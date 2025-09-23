
'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { cn } from '@/lib/utils';

type Message = {
    id: number;
    sender: 'user' | 'other';
    name: string;
    avatar: string;
    text: string;
};

const initialMessages: Message[] = [
    { id: 1, sender: 'other', name: 'Dr. Sharma', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d', text: 'Welcome everyone! We will be starting in a few minutes.' },
];

const simulatedReplies = [
    'That makes sense, thank you!',
    'Can you explain the last point again?',
    'Great explanation!',
    'I have a question about the Turing test.',
    'What are the real-world applications of this?',
];

export function LiveChat() {
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [inputValue, setInputValue] = useState('');
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        if(scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
        }
    }

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Simulate receiving messages from others
    useEffect(() => {
        const interval = setInterval(() => {
            const randomReply = simulatedReplies[Math.floor(Math.random() * simulatedReplies.length)];
            const newMessage: Message = {
                id: messages.length + 1,
                sender: 'other',
                name: 'Alex',
                avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d',
                text: randomReply,
            };
            setMessages(prev => [...prev, newMessage]);
        }, 8000); // Add a new message every 8 seconds

        return () => clearInterval(interval);
    }, [messages]);


    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (inputValue.trim()) {
            const newMessage: Message = {
                id: messages.length + 1,
                sender: 'user',
                name: 'You',
                avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704e',
                text: inputValue,
            };
            setMessages([...messages, newMessage]);
            setInputValue('');
        }
    };

    return (
        <Card className="w-full max-w-sm flex flex-col h-[70vh]">
            <CardHeader>
                <CardTitle>Live Chat</CardTitle>
            </CardHeader>
            <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
                <div className="space-y-4">
                    {messages.map((message) => (
                        <div
                            key={message.id}
                            className={cn(
                                'flex items-end gap-2',
                                message.sender === 'user' && 'justify-end'
                            )}
                        >
                            {message.sender === 'other' && (
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={message.avatar} alt={message.name} />
                                    <AvatarFallback>{message.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                            )}
                            <div
                                className={cn(
                                    'max-w-[75%] rounded-lg p-3 text-sm',
                                    message.sender === 'user'
                                        ? 'bg-primary text-primary-foreground'
                                        : 'bg-secondary'
                                )}
                            >
                                {message.sender === 'other' && <p className="font-bold mb-1">{message.name}</p>}
                                <p>{message.text}</p>
                            </div>
                             {message.sender === 'user' && (
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={message.avatar} alt={message.name} />
                                    <AvatarFallback>{message.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                            )}
                        </div>
                    ))}
                </div>
            </ScrollArea>
            <CardFooter className="pt-4 border-t">
                <form onSubmit={handleSendMessage} className="flex w-full items-center space-x-2">
                    <Input
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Type your message..."
                    />
                    <Button type="submit" size="icon">
                        <Send className="h-4 w-4" />
                    </Button>
                </form>
            </CardFooter>
        </Card>
    );
}


    