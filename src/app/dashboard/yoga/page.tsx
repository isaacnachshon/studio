
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { PersonStanding, PlayCircle, Youtube } from "lucide-react";
import Link from 'next/link';
import { Button } from "@/components/ui/button";

const yogaPoses = [
    { 
        name: "תנוחת הילד (Balasana)", 
        description: "תנוחה מרגיעה שמותחת בעדינות את הגב התחתון, הירכיים והקרסוליים, ומרגיעה את המוח.",
        image: "https://placehold.co/600x400.png",
        imageHint: "childs pose illustration",
        videoUrl: "#"
    },
    { 
        name: "תנוחת חתול-פרה (Marjaryasana-Bitilasana)", 
        description: "תנועה דינמית המסנכרנת נשימה ותנועה, משחררת מתח מהגב ומעמוד השדרה.",
        image: "https://placehold.co/600x400.png",
        imageHint: "cat cow illustration",
        videoUrl: "#"
    },
    { 
        name: "כלב מביט מטה (Adho Mukha Svanasana)", 
        description: "מתיחה לכל הגוף שממריצה, מרגיעה את מערכת העצבים ומשחררת לחץ מהכתפיים.",
        image: "https://placehold.co/600x400.png",
        imageHint: "downward dog illustration",
        videoUrl: "#"
    },
    { 
        name: "רגליים על הקיר (Viparita Karani)", 
        description: "תנוחה פסיבית ומשקמת המקלה על רגליים עייפות ומרגיעה את מערכת העצבים.",
        image: "https://placehold.co/600x400.png",
        imageHint: "legs up wall illustration",
        videoUrl: "#"
    },
];

export default function YogaPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="text-center mb-10">
          <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit mb-4 border border-primary/20">
            <PersonStanding className="h-10 w-10 text-primary" />
          </div>
          <h1 className="font-headline text-4xl font-bold">יוגה לשחרור מתחים</h1>
          <p className="text-muted-foreground mt-2 max-w-3xl mx-auto">
            תרגול יוגה עדין יכול להיות כלי עוצמתי להרגעת מערכת העצבים, להפחתת חרדה ולהשבת תחושת השקט הפנימי. התרגול מתמקד בנשימה מודעת, תנועות איטיות והרפיה.
          </p>
      </div>
      
      <Card className="shadow-xl mb-12">
         <CardContent className="p-0">
            <div className="aspect-video bg-muted rounded-t-lg flex items-center justify-center relative">
              <img src="https://placehold.co/1280x720.png" alt="Yoga practice" className="w-full h-full object-cover rounded-t-lg" data-ai-hint="yoga illustration" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                 <Link href="#" aria-label="Play guided practice">
                    <PlayCircle className="h-24 w-24 text-white/80 cursor-pointer hover:text-white hover:scale-105 transition-transform" />
                 </Link>
              </div>
            </div>
            <div className="p-6">
                <h2 className="text-2xl font-bold mb-2 font-headline">תרגול יוגה מודרך להרגעה עמוקה</h2>
                <p className="text-muted-foreground">
                    הצטרפו ל-20 דקות של תרגול יוגה משקם שנועד לשחרר מתחים פיזיים ונפשיים. אין צורך בניסיון קודם.
                </p>
            </div>
         </CardContent>
      </Card>

      <div>
        <h3 className="text-3xl font-bold text-center mb-8 font-headline">תנוחות מפתח להפגת מתחים</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {yogaPoses.map((pose) => (
            <Card key={pose.name} className="shadow-lg hover:shadow-xl transition-shadow flex flex-col">
              <CardContent className="p-0">
                <div className="aspect-video relative group">
                  <img src={pose.image} alt={pose.name} className="w-full h-full object-cover rounded-t-lg" data-ai-hint={pose.imageHint} />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                     <Link href={pose.videoUrl} aria-label={`Play video for ${pose.name}`}>
                        <PlayCircle className="h-16 w-16 text-white/80 cursor-pointer hover:text-white hover:scale-105 transition-transform" />
                    </Link>
                  </div>
                </div>
              </CardContent>
              <div className="p-6 flex-1 flex flex-col">
                <CardTitle className="font-headline text-xl mb-2">{pose.name}</CardTitle>
                <CardDescription className="flex-1">{pose.description}</CardDescription>
              </div>
               <CardFooter>
                 <Button variant="outline" className="w-full" asChild>
                    <Link href={pose.videoUrl}>
                        <Youtube className="ml-2 h-5 w-5 text-red-600"/>
                        צפה בסרטון הדרכה
                    </Link>
                 </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
