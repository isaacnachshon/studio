
"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { BrainCircuit, PlayCircle, Star, Moon, Heart, Waves, Sun, LoaderCircle, Pause, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { textToSpeech } from "@/ai/flows/tts-flow";
import { cn } from "@/lib/utils";

const meditationSessions = [
  {
    id: "anxiety-reduction",
    title: "מדיטציה להפחתת חרדה",
    description: "תרגול להתמקדות בנשימה וברגע הנוכחי, כדי להרגיע את מערכת העצבים ולהפחית תחושות של חרדה ולחץ.",
    duration: "10 דקות",
    icon: Waves,
    audioText: "במדיטציה זו, נתמקד בנשימה שלנו. נשים לב לאוויר שנכנס ויוצא, ונאפשר למחשבות לחלוף מבלי להיאחז בהן. מצאו תנוחה נוחה והתחילו...",
    image: "https://placehold.co/1280x720.png",
    imageHint: "calm meditation illustration"
  },
  {
    id: "better-sleep",
    title: "מדיטציה לשינה טובה",
    description: "הדרכה עדינה שתעזור לכם לשחרר את מחשבות היום ולהכין את הגוף והנפש לשינה עמוקה ורגועה.",
    duration: "15 דקות",
    icon: Moon,
    audioText: "הגיע הזמן לנוח. שחררו את כל מה שהיה היום. נרפה את הגוף, איבר אחר איבר, ונאפשר לעצמנו לשקוע אל תוך שינה שלווה ומרפאת.",
    image: "https://placehold.co/1280x720.png",
    imageHint: "peaceful sleep illustration"
  },
  {
    id: "body-scan",
    title: "סריקת גוף להפגת מתחים",
    description: "תרגול מודרך לסריקת הגוף מכף רגל ועד ראש, לשחרור מתחים פיזיים וחיבור מחודש לתחושות הגוף.",
    duration: "20 דקות",
    icon: Star,
    audioText: "נעבור במסע דרך הגוף שלנו. נתחיל מכפות הרגליים, ונשים לב לכל תחושה, מבלי לשפוט. נאפשר לכל אזור להירגע ולהשתחרר.",
    image: "https://placehold.co/1280x720.png",
    imageHint: "serene body scan"
  },
  {
    id: "loving-kindness",
    title: "מדיטציית חמלה ואהבה",
    description: "תרגול לפיתוח תחושות של חמלה, טוב לב ואהבה כלפי עצמכם וכלפי אחרים, לשיפור הרווחה הנפשית.",
    duration: "12 דקות",
    icon: Heart,
    audioText: "נחזור על משפטים של טוב לב. מי יתן ואהיה מאושר. מי יתן ואהיה בריא. מי יתן ואהיה בטוח. נשלח את האיחולים האלו גם לאחרים.",
    image: "https://placehold.co/1280x720.png",
    imageHint: "glowing heart illustration"
  },
  {
    id: "gratitude",
    title: "מדיטציית הכרת תודה",
    description: "התמקדו בדברים הטובים בחייכם, קטנים כגדולים, כדי לטפח גישה חיובית ולהגביר את תחושת האושר.",
    duration: "8 דקות",
    icon: Sun,
    audioText: "בואו ניקח רגע לחשוב על שלושה דברים שאנחנו מודים עליהם היום. זה יכול להיות כל דבר. הרגישו את תחושת התודה ממלאה אתכם.",
    image: "https://placehold.co/1280x720.png",
    imageHint: "warm sunrise illustration"
  },
];


export default function MeditationPage() {
  const [isClient, setIsClient] = useState(false);
  const [selectedSession, setSelectedSession] = useState(meditationSessions[0]);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [currentPlayingId, setCurrentPlayingId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (audioUrl && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Error playing audio:", e));
    }
  }, [audioUrl]);

  const handlePlayAudio = async (sessionId: string, text: string) => {
    if (currentPlayingId === sessionId && audioRef.current) {
      if (!audioRef.current.paused) {
        audioRef.current.pause();
        setCurrentPlayingId(null);
        return;
      } else {
        audioRef.current.play().catch(e => console.error("Error playing audio:", e));
        setCurrentPlayingId(sessionId);
        return;
      }
    }

    setCurrentPlayingId(sessionId);
    setIsGeneratingAudio(true);
    setAudioUrl(null);
    try {
      const result = await textToSpeech(text);
      if (result?.media) {
        setAudioUrl(result.media);
      }
    } catch (error) {
      console.error("Failed to generate audio", error);
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  if (!isClient) {
    return null;
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      {audioUrl && <audio ref={audioRef} src={audioUrl} onEnded={() => setCurrentPlayingId(null)} />}
      
      <Card className="w-full max-w-5xl mx-auto shadow-xl mb-12 overflow-hidden">
        <div className="relative aspect-video md:aspect-[2.4/1]">
            <img src={selectedSession.image} alt={selectedSession.title} className="absolute inset-0 w-full h-full object-cover" data-ai-hint={selectedSession.imageHint} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 text-white">
                <div className="mx-auto bg-white/10 rounded-full p-3 w-fit mb-4 border border-white/20">
                    <BrainCircuit className="h-10 w-10 text-white" />
                </div>
                <h1 className="font-headline text-4xl md:text-5xl font-bold">{selectedSession.title}</h1>
                <p className="text-white/80 mt-2 max-w-2xl text-lg">
                    {selectedSession.description}
                </p>
            </div>
             <div className="absolute top-6 right-6 z-10 p-4 bg-black/30 backdrop-blur-sm rounded-lg flex items-center gap-4">
                <Button
                    size="icon"
                    variant="ghost"
                    className="text-white hover:bg-white/20 hover:text-white"
                    onClick={() => handlePlayAudio(selectedSession.id, selectedSession.audioText)}
                    disabled={isGeneratingAudio && currentPlayingId === selectedSession.id}
                    
                  >
                    {isGeneratingAudio && currentPlayingId === selectedSession.id ? (
                      <LoaderCircle className="h-6 w-6 animate-spin" />
                    ) : currentPlayingId === selectedSession.id && audioRef.current && !audioRef.current.paused ? (
                        <Pause className="h-6 w-6" />
                    ) : (
                      <Volume2 className="h-6 w-6" />
                    )}
                    <span className="sr-only">נגן הסבר</span>
                </Button>
                <div className="text-right">
                    <p className="font-bold text-lg">התחל תרגול</p>
                    <p className="text-sm text-white/80">{selectedSession.duration}</p>
                </div>
                <Button size="icon" className="h-14 w-14 rounded-full bg-primary hover:bg-primary/90">
                    <PlayCircle className="h-8 w-8"/>
                </Button>
             </div>
        </div>
      </Card>
      
      <div>
        <h2 className="text-2xl font-bold text-center mb-6">מדיטציות נוספות</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {meditationSessions.map((session) => {
                 const isSelected = selectedSession.id === session.id;
                 
                return (
                    <Card key={session.id} className={cn("shadow-lg flex flex-col hover:shadow-xl transition-shadow cursor-pointer", isSelected && "ring-2 ring-primary")} onClick={() => setSelectedSession(session)}>
                        <CardHeader className="flex-row items-center gap-4 pb-4">
                        <div className="p-3 rounded-full bg-primary/10">
                            <session.icon className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle className="text-xl">{session.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <p className="text-muted-foreground text-sm">{session.description}</p>
                        </CardContent>
                        <CardFooter className="flex justify-between items-center bg-muted/50 p-3">
                            <span className="text-sm font-semibold text-primary">{session.duration}</span>
                             <Button size="sm" variant={isSelected ? "default" : "outline"}>
                                {isSelected ? 'נבחר' : 'בחר מדיטציה'}
                            </Button>
                        </CardFooter>
                    </Card>
                )
            })}
        </div>
      </div>
    </div>
  );
}
