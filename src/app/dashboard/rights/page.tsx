
"use client";

import { useState, useRef, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ShieldQuestion, Send, Bot, User, LoaderCircle } from "lucide-react";
import { rightsChat } from "@/ai/flows/rights-chat-flow";
import { Badge } from "@/components/ui/badge";

interface Message {
    sender: 'user' | 'bot';
    text: string;
}

export default function RightsChatPage() {
    const [messages, setMessages] = useState<Message[]>([
        { sender: 'bot', text: 'שלום! אני כאן כדי לסייע לך בכל הקשור לזכויות נכי צה"ל. איך אני יכול לעזור לך היום? תוכל לשאול על תהליכים, טפסים, או זכויות ספציפיות.' }
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    const handleSendMessage = async () => {
        if (inputValue.trim() === "" || isLoading) return;

        const userMessage: Message = { sender: 'user', text: inputValue };
        setMessages(prev => [...prev, userMessage]);
        setInputValue("");
        setIsLoading(true);

        try {
            const response = await rightsChat(inputValue);
            const botMessage: Message = { sender: 'bot', text: response };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error("Error fetching chat response:", error);
            const errorMessage: Message = { sender: 'bot', text: 'אני מתנצל, התרחשה שגיאה. אנא נסה שוב מאוחר יותר.' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleQuickAction = (text: string) => {
        setInputValue(text);
    }

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            handleSendMessage();
        }
    }

    useEffect(() => {
        if (scrollAreaRef.current) {
            const scrollElement = scrollAreaRef.current.querySelector('div');
            if (scrollElement) {
                scrollElement.scrollTo({
                    top: scrollElement.scrollHeight,
                    behavior: 'smooth'
                });
            }
        }
    }, [messages]);

    const quickActions = [
        "איך מגישים תביעה להכרה?",
        "מהן הזכויות שלי בנושא רכב רפואי?",
        "הסבר על טופס 816",
        "מה התהליך לקבלת כלב שירות?"
    ]

    return (
        <div className="container mx-auto p-4 md:p-8 flex items-center justify-center min-h-[calc(100vh-8rem)]">
            <Card className="w-full max-w-4xl h-[80vh] flex flex-col shadow-2xl">
                <CardHeader className="flex flex-row items-center gap-4">
                    <ShieldQuestion className="h-8 w-8 text-primary"/>
                    <div>
                        <CardTitle className="font-headline text-2xl">סייען זכויות נכי צה"ל</CardTitle>
                        <CardDescription>שאל אותי כל דבר על זכויות, טפסים ותהליכים.</CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col p-0">
                    <ScrollArea className="flex-1 p-6" ref={scrollAreaRef}>
                        <div className="space-y-6">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                                <Avatar className="border-2 border-primary/20">
                                    <AvatarFallback>{msg.sender === 'user' ? <User/> : <Bot/>}</AvatarFallback>
                                </Avatar>
                                <div className={`max-w-xs md:max-w-xl p-3 rounded-lg ${msg.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                    <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                                </div>
                            </div>
                        ))}
                         {isLoading && (
                            <div className="flex items-start gap-3">
                                <Avatar className="border-2 border-primary/20">
                                    <AvatarFallback><Bot/></AvatarFallback>
                                </Avatar>
                                <div className="max-w-xs md:max-w-md p-3 rounded-lg bg-muted flex items-center">
                                    <LoaderCircle className="h-5 w-5 animate-spin text-primary"/>
                                </div>
                            </div>
                        )}
                        </div>
                    </ScrollArea>
                    
                    <div className="p-4 border-t bg-background space-y-3">
                        <div className="flex flex-wrap gap-2">
                            {quickActions.map(action => (
                                <Button key={action} variant="outline" size="sm" onClick={() => handleQuickAction(action)}>
                                    {action}
                                </Button>
                            ))}
                        </div>
                        <div className="flex items-center gap-2">
                            <Input 
                                placeholder="כתוב את שאלתך כאן..." 
                                className="flex-1"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={handleKeyDown}
                                disabled={isLoading}
                            />
                            <Button onClick={handleSendMessage} disabled={isLoading}>
                                <Send className="h-5 w-5"/>
                                <span className="sr-only">שלח</span>
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
