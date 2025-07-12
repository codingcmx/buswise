import { SidebarProvider, Sidebar, SidebarInset, SidebarContent, SidebarHeader } from '@/components/ui/sidebar';
import { Chatbot } from '@/components/chatbot/chatbot';
import { BusWiseLogo } from '@/components/icons';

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
               <div className="relative z-10 flex flex-col items-center justify-center">
                <BusWiseLogo className="h-24 w-24 text-primary/30" />
                 <p className="mt-4 max-w-sm text-lg text-muted-foreground">
                    Use the chatbot on the left to start a new conversation. You can ask for bus routes, find your bookings, or ask general questions.
                  </p>
               </div>
            </div>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </div>
  );
}
