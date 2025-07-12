import { SidebarProvider, Sidebar, SidebarInset, SidebarContent, SidebarHeader } from '@/components/ui/sidebar';
import { Chatbot } from '@/components/chatbot/chatbot';
import { BusWiseLogo } from '@/components/icons';
import { Badge } from '@/components/ui/badge';

export default function Home() {
  return (
    <div className="h-full">
      <SidebarProvider>
        <div className="flex h-full">
          <Sidebar collapsible="icon" className="w-96">
            <SidebarHeader>
              <div className="flex items-center gap-2 p-2">
                <BusWiseLogo className="h-8 w-8 text-primary" />
                <div className="flex flex-col">
                  <h2 className="text-lg font-semibold font-headline">
                    BusWise
                  </h2>
                  <p className="text-xs text-muted-foreground">AI Travel Assistant</p>
                </div>
              </div>
            </SidebarHeader>
            <SidebarContent className="p-0">
              <Chatbot />
            </SidebarContent>
          </Sidebar>
          <SidebarInset>
            <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-background relative overflow-hidden">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-background to-background"></div>
               <div className="relative z-10">
                <Badge variant="outline" className="mb-4 text-primary border-primary/50">Your Smart Travel Companion</Badge>
                <h1 className="text-5xl font-bold font-headline text-primary tracking-tight">
                  Welcome to BusWise
                </h1>
                <p className="mt-4 max-w-xl text-lg text-muted-foreground">
                  Your journey begins here. Use our intelligent assistant on the left to find bus routes, retrieve your bookings, or ask any travel-related questions.
                </p>
               </div>
            </div>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </div>
  );
}
