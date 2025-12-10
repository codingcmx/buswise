import { Chatbot } from '@/components/chatbot/chatbot';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="h-full bg-background flex flex-col">
        <header className="p-4 border-b flex justify-between items-center bg-white">
            <h1 className="text-xl font-bold">RingGenie AI / BusWise</h1>
            <div className="flex gap-2">
                <Link href="/dashboard"><Button variant="outline">Dashboard</Button></Link>
                <Link href="/auth/login"><Button>Login</Button></Link>
            </div>
        </header>
      <div className="flex-1 overflow-hidden">
        <Chatbot />
      </div>
    </div>
  );
}
