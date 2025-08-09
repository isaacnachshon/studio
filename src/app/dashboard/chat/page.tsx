
"use client";

import { useState, useRef, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessagesSquare, Send, Smile } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
    user: string;
    avatar: string;
    text: string;
    time: string;
    isMe: boolean;
}

const initialMessages: Message[] = [
    { user: "איתן", avatar: "https://placehold.co/40x40/F0E68C/333333.png", text: "היי חברים, יום קצת קשה עובר עליי. שמח שיש את המקום הזה.", time: "10:30", isMe: false },
    { user: "דניאל", avatar: "https://placehold.co/40x40/E6E6FA/333333.png", text: "כולנו פה אחד בשביל השני. תרגיש חופשי לשתף.", time: "10:32", isMe: false },
    { user: "אנונימי", avatar: "https://placehold.co/40x40/D3D3D3/333333.png", text: "לפעמים רק לכתוב את זה עוזר.", time: "10:35", isMe: false },
];

export default function ChatPage() {
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [inputValue, setInputValue] = useState("");
    const scrollAreaRef = useRef<HTMLDivElement>(null);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const handleSendMessage = () => {
        if (inputValue.trim() === "") return;

        const newMessage: Message = {
            user: "אתה",
            avatar: "https://placehold.co/40x40/FFB6C1/333333.png",
            text: inputValue,
            time: new Date().toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' }),
            isMe: true,
        };

        setMessages([...messages, newMessage]);
        setInputValue("");
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            handleSendMessage();
        }
    }

    useEffect(() => {
        if (scrollAreaRef.current) {
            const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
            if (viewport) {
                viewport.scrollTo({
                    top: viewport.scrollHeight,
                    behavior: 'smooth'
                });
            }
        }
    }, [messages]);

    if (!isClient) {
        return null; // or a loading skeleton
    }

    return (
        <div className="flex flex-col h-[calc(100vh-4rem)] bg-muted/30">
             <div className="absolute inset-0 bg-[url('https://placehold.co/1920x1080.png')] bg-cover bg-center opacity-10" data-ai-hint="abstract pattern"></div>
            <CardHeader className="relative flex flex-row items-center gap-4 p-4 border-b bg-background/80 backdrop-blur-sm sticky top-16 z-10">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10">
                    <MessagesSquare className="h-6 w-6 text-primary"/>
                </div>
                <div>
                    <CardTitle className="font-headline text-xl">שיחה פתוחה</CardTitle>
                    <CardDescription>מרחב בטוח ואנונימי לשיתוף ותמיכה הדדית.</CardDescription>
                </div>
            </CardHeader>
                
            <ScrollArea className="flex-1" ref={scrollAreaRef}>
                <div className="relative p-4 md:p-6 space-y-6">
                {messages.map((msg, index) => (
                    <div key={index} className={cn(
                        "flex items-end gap-2 max-w-[80%] md:max-w-[70%]",
                        msg.isMe ? 'ml-auto flex-row-reverse' : 'mr-auto'
                    )}>
                        <Avatar className="h-8 w-8 shadow-sm">
                            <AvatarImage src={msg.avatar} data-ai-hint="person face" />
                            <AvatarFallback>{msg.user.substring(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div className={cn(
                            "relative p-3 rounded-2xl shadow-md",
                            msg.isMe 
                                ? 'bg-primary text-primary-foreground rounded-br-none' 
                                : 'bg-card rounded-bl-none'
                        )}>
                             {!msg.isMe && <p className="font-semibold text-sm mb-1 text-primary">{msg.user}</p>}
                            <p className="text-sm">{msg.text}</p>
                            <p className={cn(
                                "text-xs mt-2 text-right",
                                msg.isMe ? 'text-primary-foreground/70' : 'text-muted-foreground'
                            )}>{msg.time}</p>
                        </div>
                    </div>
                ))}
                </div>
            </ScrollArea>
            
            <div className="relative p-4 border-t bg-background/80 backdrop-blur-sm sticky bottom-0">
                <div className="relative">
                    <Input 
                        placeholder="כתוב הודעה..." 
                        className="flex-1 rounded-full py-6 pr-12 pl-4 bg-muted border-transparent focus:border-primary focus:ring-primary"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                     <div className="absolute top-1/2 -translate-y-1/2 right-2 flex items-center">
                         <Button variant="ghost" size="icon" className="text-muted-foreground">
                            <Smile className="h-6 w-6"/>
                        </Button>
                    </div>
                    <Button onClick={handleSendMessage} size="icon" className="absolute top-1/2 -translate-y-1/2 left-2 rounded-full w-10 h-10">
                        <Send className="h-5 w-5"/>
                        <span className="sr-only">שלח</span>
                    </Button>
                </div>
            </div>
        </div>
    );

    