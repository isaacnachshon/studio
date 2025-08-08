import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PersonStanding, PlayCircle } from "lucide-react";

const yogaPoses = [
    { name: "תנוחת הר", description: "עמידת בסיס לחיזוק היציבה והארקה." },
    { name: "כלב מביט מטה", description: "מתיחה עמוקה לגב, לכתפיים ולרגליים." },
    { name: "תנוחת הלוחם 2", description: "מחזקת רגליים ופותחת את הירכיים והחזה." },
    { name: "תנוחת העץ", description: "משפרת שיווי משקל וריכוז." },
]

export default function YogaPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="text-center mb-8">
          <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit mb-4 border border-primary/20">
            <PersonStanding className="h-10 w-10 text-primary" />
          </div>
          <h1 className="font-headline text-3xl font-bold">תרגילי יוגה לשחרור והרגעה</h1>
          <p className="text-muted-foreground mt-2">
            תנועות עדינות לחיבור בין גוף לנפש. התרגול מתאים לכל הרמות.
          </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
           <Card className="shadow-xl">
             <CardContent className="p-0">
                <div className="aspect-video bg-muted rounded-t-lg flex items-center justify-center relative">
                  <img src="https://placehold.co/1280x720.png" alt="Yoga practice" className="w-full h-full object-cover rounded-t-lg" data-ai-hint="yoga nature" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <PlayCircle className="h-24 w-24 text-white/80 cursor-pointer hover:text-white hover:scale-105 transition-transform" />
                  </div>
                </div>
                <div className="p-6">
                    <h2 className="text-2xl font-bold mb-2">תרגול יוגה מודרך למתחילים</h2>
                    <p className="text-muted-foreground">
                        הצטרפו אלינו ל-15 דקות של תרגול יוגה עדין, שנועד להרגיע את מערכת העצבים, 
                        לשחרר מתח מהשרירים ולהכין אתכם ליום רגוע יותר.
                    </p>
                </div>
             </CardContent>
           </Card>
        </div>
        <div className="lg:col-span-1">
            <Card className="shadow-xl h-full">
                <CardHeader>
                    <CardTitle>תנוחות מפתח בתרגול</CardTitle>
                    <CardDescription>תנוחות אלו יעזרו לכם להתמקד ולהעמיק את התרגול.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {yogaPoses.map((pose, index) => (
                            <li key={index} className="flex items-start gap-4">
                               <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">{index + 1}</div>
                               <div>
                                 <h4 className="font-semibold">{pose.name}</h4>
                                 <p className="text-sm text-muted-foreground">{pose.description}</p>
                               </div>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
