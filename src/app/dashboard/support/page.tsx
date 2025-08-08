import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HelpCircle, Ear, Compass, ShieldCheck } from "lucide-react";
import Link from 'next/link';

const supportTools = [
  {
    title: "טכניקת 5-4-3-2-1",
    description: "שיטת קרקוע שעוזרת לחזור לרגע הנוכחי בזמן התקף חרדה. התמקד בחמישה דברים שאתה רואה, ארבעה שאתה נוגע, שלושה שאתה שומע, שניים שאתה מריח, ואחד שאתה טועם.",
    icon: Compass,
  },
  {
    title: "נשימה סרעפתית",
    description: "שכב על הגב, הנח יד על הבטן ויד על החזה. נשום עמוק דרך האף כך שהיד על הבטן עולה, ונשוף לאט דרך הפה. זה מאט את קצב הלב ומרגיע.",
    icon: ShieldCheck,
  },
  {
    title: "האזנה מודעת",
    description: "עצום עיניים והתמקד בכל הצלילים סביבך, קרובים ורחוקים, מבלי לשפוט אותם. זה מפנה את המיקוד מהמחשבות המלחיצות.",
    icon: Ear,
  },
];

export default function SupportPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="text-center mb-10">
          <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit mb-4 border border-primary/20">
            <HelpCircle className="h-10 w-10 text-primary" />
          </div>
          <h1 className="font-headline text-4xl font-bold">כלים להתמודדות עם חרדה והתקפי זעם</h1>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            כאן תמצאו כלים ומשאבים שיכולים לעזור לכם ברגעים קשים. אתם לא לבד.
          </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {supportTools.map((tool) => (
          <Card key={tool.title} className="shadow-lg flex flex-col">
            <CardHeader className="flex flex-row items-center gap-4">
               <div className="p-3 rounded-full bg-primary/10">
                 <tool.icon className="h-8 w-8 text-primary" />
               </div>
              <CardTitle>{tool.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <p className="text-muted-foreground">{tool.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-12 bg-accent/30 border-accent/50 text-center shadow-lg">
        <CardHeader>
            <CardTitle>זקוק לעזרה נוספת?</CardTitle>
            <CardDescription>תרגילי הנשימה והמדיטציה באפליקציה יכולים לסייע מאוד. אם אתה מרגיש צורך, אל תהסס לדבר בצ'אט הפתוח.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4 justify-center">
            <Link href="/dashboard/breathing" className="text-primary font-semibold hover:underline">לתרגילי נשימה</Link>
            <span className="text-muted-foreground">|</span>
            <Link href="/dashboard/chat" className="text-primary font-semibold hover:underline">לשיחה הפתוחה</Link>
        </CardContent>
      </Card>
    </div>
  );
}
