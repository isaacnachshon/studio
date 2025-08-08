import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, PlayCircle } from "lucide-react";

export default function MeditationPage() {
  return (
    <div className="container mx-auto p-4 md:p-8 flex items-center justify-center min-h-[calc(100vh-8rem)]">
      <Card className="w-full max-w-3xl shadow-xl">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit mb-4 border border-primary/20">
            <BrainCircuit className="h-10 w-10 text-primary" />
          </div>
          <CardTitle className="font-headline text-3xl">מדיטציה מונחית: מציאת השקט הפנימי</CardTitle>
          <CardDescription>
            קחו רגע לעצמכם. עצמו עיניים, התמקדו בנשימה, והניחו למחשבות לחלוף.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          <div className="aspect-video bg-muted rounded-lg flex flex-col items-center justify-center relative overflow-hidden">
             <img src="https://placehold.co/1280x720.png" alt="Calm landscape" className="absolute inset-0 w-full h-full object-cover opacity-50" data-ai-hint="calm landscape" />
             <div className="absolute inset-0 bg-black/30"></div>
             <div className="z-10 text-center text-white">
                <PlayCircle className="h-24 w-24 mb-4 cursor-pointer hover:scale-110 transition-transform"/>
                <p className="text-lg font-semibold">לחץ כאן כדי להתחיל את המדיטציה</p>
                <p>משך: 10 דקות</p>
             </div>
          </div>
          <div className="mt-6 text-right">
            <h3 className="text-xl font-bold mb-2">על המדיטציה</h3>
            <p className="text-muted-foreground">
              מדיטציה זו נועדה לעזור לכם להתחבר לרגע הנוכחי, להפחית מתח ולשפר את המיקוד. 
              היא מתאימה למתחילים ומתקדמים כאחד. מומלץ למצוא מקום שקט בו לא יפריעו לכם.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
