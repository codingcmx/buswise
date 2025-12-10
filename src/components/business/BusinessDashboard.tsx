"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

export default function BusinessDashboard({ business, faqs, callLogs }: any) {
  const [config, setConfig] = useState(business.config || {});
  const { toast } = useToast();
  const router = useRouter();

  const handleConfigUpdate = async () => {
    try {
      const res = await fetch(`/api/business/${business.id}/config`, {
        method: "PUT",
        body: JSON.stringify(config),
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) throw new Error("Failed to update");
      toast({ title: "Updated", description: "Business settings updated." });
      router.refresh();
    } catch (e) {
      toast({ title: "Error", variant: "destructive" });
    }
  };

  const [newFaq, setNewFaq] = useState({ question: "", answer: "" });
  const handleAddFaq = async () => {
     try {
      const res = await fetch(`/api/business/${business.id}/faq`, {
        method: "POST",
        body: JSON.stringify(newFaq),
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) throw new Error("Failed to add");
      toast({ title: "Added", description: "FAQ added." });
      setNewFaq({ question: "", answer: "" });
      router.refresh();
    } catch (e) {
      toast({ title: "Error", variant: "destructive" });
    }
  };

  const handleDeleteFaq = async (id: string) => {
       try {
      const res = await fetch(`/api/business/${business.id}/faq?faqId=${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete");
      toast({ title: "Deleted", description: "FAQ deleted." });
      router.refresh();
    } catch (e) {
      toast({ title: "Error", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">{business.name}</h1>
      </div>

      <Tabs defaultValue="settings">
        <TabsList>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="faq">FAQs</TabsTrigger>
          <TabsTrigger value="logs">Call Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Business Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Greeting Script</Label>
                <Textarea 
                    value={config.greeting_script || ""} 
                    onChange={(e) => setConfig({...config, greeting_script: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Closing Script</Label>
                <Textarea 
                    value={config.closing_script || ""} 
                    onChange={(e) => setConfig({...config, closing_script: e.target.value})}
                />
              </div>
               <div className="space-y-2">
                <Label>Aggressiveness</Label>
                <Input 
                    value={config.booking_aggressiveness_level || ""} 
                    onChange={(e) => setConfig({...config, booking_aggressiveness_level: e.target.value})}
                />
              </div>
              <Button onClick={handleConfigUpdate}>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="faq">
          <Card>
            <CardHeader>
              <CardTitle>Knowledge Base</CardTitle>
              <CardDescription>Add questions and answers for the AI.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 border p-4 rounded-md bg-gray-50">
                <h3 className="font-semibold">Add New FAQ</h3>
                <div className="grid gap-2">
                    <Label>Question</Label>
                    <Input value={newFaq.question} onChange={e => setNewFaq({...newFaq, question: e.target.value})} />
                </div>
                <div className="grid gap-2">
                    <Label>Answer</Label>
                    <Input value={newFaq.answer} onChange={e => setNewFaq({...newFaq, answer: e.target.value})} />
                </div>
                <Button onClick={handleAddFaq}>Add FAQ</Button>
              </div>

              <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Question</TableHead>
                        <TableHead>Answer</TableHead>
                        <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {faqs.map((faq: any) => (
                        <TableRow key={faq.id}>
                            <TableCell>{faq.question}</TableCell>
                            <TableCell>{faq.answer}</TableCell>
                            <TableCell>
                                <Button variant="destructive" size="sm" onClick={() => handleDeleteFaq(faq.id)}>Delete</Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs">
             <Card>
            <CardHeader>
              <CardTitle>Call Logs</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Caller</TableHead>
                        <TableHead>Intent</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Transcript</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {callLogs.map((log: any) => (
                        <TableRow key={log.id}>
                            <TableCell>{new Date(log.created_at).toLocaleString()}</TableCell>
                            <TableCell>{log.caller_number}</TableCell>
                            <TableCell>{log.intent || "-"}</TableCell>
                            <TableCell>{log.status}</TableCell>
                            <TableCell>
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button variant="outline" size="sm">View</Button>
                                    </DialogTrigger>
                                    <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
                                        <DialogHeader>
                                            <DialogTitle>Call Transcript</DialogTitle>
                                        </DialogHeader>
                                        <div className="whitespace-pre-wrap text-sm">
                                            {log.transcript}
                                        </div>
                                    </DialogContent>
                                </Dialog>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
