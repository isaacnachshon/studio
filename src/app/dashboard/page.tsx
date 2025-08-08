
import Link from "next/link";
import {
  ArrowLeft,
  Wind,
  BrainCircuit,
  PersonStanding,
  MessagesSquare,
  HelpCircle,
  Users,
  MessageCircle,
  Hash,
  ShieldQuestion,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EmergencyButton } from "@/components/emergency-button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const featureCards = [
  {
    title: "תרגילי נשימה",
    description: "תרגילים להרגעה והפחתת לחץ.",
    href: "/dashboard/breathing",
    icon: Wind,
  },
  {
    title: "מדיטציה מודרכת",
    description: "מצא שקט פנימי והתחבר לעצמך.",
    href: "/dashboard/meditation",
    icon: BrainCircuit,
  },
  {
    title: "תרגילי יוגה",
    description: "שחרר מתחים פיזיים ונפשיים.",
    href: "/dashboard/yoga",
    icon: PersonStanding,
  },
  {
    title: "זכויות ומידע",
    description: 'סיוע ומידע על זכויות נכי צה"ל.',
    href: "/dashboard/rights",
    icon: ShieldQuestion,
  },
  {
    title: "כלים לחרדה",
    description: "סיוע ומשאבים להתמודדות.",
    href: "/dashboard/support",
    icon: HelpCircle,
  },
];

const availableUsers = [
    { name: "דניאל", avatar: "https://placehold.co/40x40/E6E6FA/333333.png" },
    { name: "איתן", avatar: "https://placehold.co/40x40/F0E68C/333333.png" },
    { name: "מיכל", avatar: "https://placehold.co/40x40/ADD8E6/333333.png" },
    { name: "אנונימי", avatar: "https://placehold.co/40x40/D3D3D3/333333.png" },
    { name: "רוני", avatar: "https://placehold.co/40x40/90EE90/333333.png" },
    { name: "יוסי", avatar: "https://placehold.co/40x40/FFB6C1/333333.png" },
];

const ageGroupRooms = [
    { title: "קבוצת גיל 20-29", members: 7, href:"/dashboard/chat" },
    { title: "קבוצת גיל 30-39", members: 12, href:"/dashboard/chat" },
    { title: "קבוצת גיל 40-49", members: 9, href:"/dashboard/chat" },
    { title: "קבוצת גיל 50-59", members: 5, href:"/dashboard/chat" },
    { title: "קבוצת גיל 60+", members: 8, href:"/dashboard/chat" },
];

export default function DashboardPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          ברוך השב, יוסי
        </h1>
        <p className="text-muted-foreground">שמחים לראות אותך. תמיד יש פה אוזן קשבת.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Main content - Chat and available users */}
        <div className="lg:col-span-8 space-y-8">
            <Card className="hover:shadow-lg hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-1 bg-gradient-to-br from-card to-primary/5">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <MessagesSquare className="h-8 w-8 text-primary"/>
                        <div>
                            <CardTitle className="text-2xl font-headline">השיחה הכללית פעילה</CardTitle>
                            <CardDescription>המרחב המרכזי פתוח לכולם. בואו לדבר, לשתף ולהקשיב.</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="bg-muted/70 p-4 rounded-lg h-40 flex flex-col justify-end">
                        <div className="space-y-3 overflow-hidden">
                            <p className="text-sm"><span className="font-semibold">איתן:</span> היי חברים, יום קצת קשה עובר עליי...</p>
                            <p className="text-sm"><span className="font-semibold text-primary">אתה:</span> היי איתן, אני כאן אם אתה רוצה לדבר.</p>
                             <p className="text-sm"><span className="font-semibold">דניאל:</span> כולנו פה אחד בשביל השני.</p>
                        </div>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button asChild className="w-full">
                        <Link href="/dashboard/chat">
                            <MessageCircle className="ml-2 h-5 w-5" />
                            הצטרף לשיחה הכללית
                        </Link>
                    </Button>
                </CardFooter>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        <Hash className="h-6 w-6 text-primary" />
                        חדרי שיחה לפי גיל
                    </CardTitle>
                     <CardDescription>מצאו חברים עם תחומי עניין דומים בגילכם.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {ageGroupRooms.map(room => (
                        <Link href={room.href} key={room.title} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors">
                            <div>
                                <p className="font-semibold">{room.title}</p>
                                <p className="text-sm text-muted-foreground">{room.members} משתתפים</p>
                            </div>
                            <Button variant="ghost" size="icon">
                               <ArrowLeft className="h-5 w-5 text-primary" />
                            </Button>
                        </Link>
                    ))}
                </CardContent>
            </Card>
        </div>

        {/* Sidebar - Emergency and other features */}
        <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
            <div className="flex justify-center items-center">
                <EmergencyButton />
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        <Users className="h-6 w-6 text-primary" />
                        זמינים לשיחה עכשיו
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-4 justify-center">
                    {availableUsers.map(user => (
                        <div key={user.name} className="flex items-center gap-2 flex-col text-center w-20">
                            <div className="relative">
                                <Avatar className="h-16 w-16 border-2 border-primary/40">
                                    <AvatarImage src={user.avatar} data-ai-hint="person face" />
                                    <AvatarFallback>{user.name.substring(0,2)}</AvatarFallback>
                                </Avatar>
                                <Badge className="absolute -bottom-1 -right-1 border-2 border-background bg-green-500 p-0 h-4 w-4">
                                   <span className="sr-only">Online</span>
                                </Badge>
                            </div>
                            <span className="text-sm font-medium truncate w-full">{user.name}</span>
                        </div>
                    ))}
                </CardContent>
                 <CardFooter>
                    <Button variant="outline" className="w-full">
                        ראה את כולם
                    </Button>
                </CardFooter>
            </Card>

            <div className="space-y-4">
                <h3 className="text-xl font-bold font-headline text-center lg:text-right">כלים נוספים לתמיכה</h3>
                 {featureCards.map((feature) => (
                    <Card
                    key={feature.title}
                    className="hover:shadow-lg hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-1"
                    >
                    <CardHeader className="flex flex-row items-center justify-between p-4">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <feature.icon className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <p className="font-semibold">{feature.title}</p>
                                <p className="text-sm text-muted-foreground">{feature.description}</p>
                            </div>
                        </div>
                         <Button variant="ghost" size="icon" asChild>
                            <Link href={feature.href}>
                                <ArrowLeft className="h-5 w-5 text-primary" />
                            </Link>
                        </Button>
                    </CardHeader>
                    </Card>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}
