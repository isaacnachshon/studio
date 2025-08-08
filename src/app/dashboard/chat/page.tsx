import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessagesSquare, Send } from "lucide-react";

const messages = [
    { user: "איתן", avatar: "https://placehold.co/40x40.png", text: "היי חברים, יום קצת קשה עובר עליי. שמח שיש את המקום הזה.", time: "10:30", isMe: false },
    { user: "אתה", avatar: "https://placehold.co/40x40.png", text: "היי איתן, אני כאן אם אתה רוצה לדבר.", time: "10:31", isMe: true },
    { user: "דניאל", avatar: "https://placehold.co/40x40.png", text: "כולנו פה אחד בשביל השני. תרגיש חופשי לשתף.", time: "10:32", isMe: false },
    { user: "אנונימי", avatar: "https://placehold.co/40x40.png", text: "לפעמים רק לכתוב את זה עוזר.", time: "10:35", isMe: false },
]

export default function ChatPage() {
  return (
    <div className="container mx-auto p-4 md:p-8 flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <Card className="w-full max-w-4xl h-[70vh] flex flex-col shadow-2xl">
            <CardHeader className="flex flex-row items-center gap-4">
                <MessagesSquare className="h-8 w-8 text-primary"/>
                <div>
                    <CardTitle className="font-headline text-2xl">שיחה פתוחה</CardTitle>
                    <CardDescription>מרחב בטוח ואנונימי לשיתוף ותמיכה הדדית.</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-0">
                <ScrollArea className="flex-1 p-6">
                    <div className="space-y-6">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex items-end gap-3 ${msg.isMe ? 'flex-row-reverse' : ''}`}>
                            <Avatar>
                                <AvatarImage src={msg.avatar} data-ai-hint="person face" />
                                <AvatarFallback>{msg.user.substring(0, 2)}</AvatarFallback>
                            </Avatar>
                            <div className={`max-w-xs md:max-w-md p-3 rounded-lg ${msg.isMe ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                <p className="text-sm">{msg.text}</p>
                                <p className={`text-xs mt-1 ${msg.isMe ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{msg.time}</p>
                            </div>
                        </div>
                    ))}
                    </div>
                </ScrollArea>
                <div className="p-4 border-t bg-background">
                    <div className="flex items-center gap-2">
                        <Input placeholder="כתוב הודעה..." className="flex-1"/>
                        <Button>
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
