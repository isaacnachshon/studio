
"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Wind, Play, Pause, RotateCcw, Zap, HeartPulse, Brain, Leaf, Award, Shield, Sun, Moon, Coffee, Anchor, Volume2, LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { textToSpeech } from "@/ai/flows/tts-flow";

const breathingExercises = [
  {
    id: 'box-breathing',
    title: "נשימת קופסה (4-4-4-4)",
    icon: Anchor,
    explanation: "טכניקה פשוטה ויעילה להפחתת לחץ ושיפור הריכוז. היא מסייעת להסדיר את מערכת העצבים האוטונומית ולהשיב תחושת שליטה.",
    benefits: ["הפחתת מתח וחרדה", "שיפור המיקוד והריכוז", "הסדרת קצב הלב"],
    steps: [
      { instruction: "שאפו לספירת 4", duration: 4, scale: 1.2 },
      { instruction: "החזיקו אוויר לספירת 4", duration: 4, scale: 1.2 },
      { instruction: "נשפו לספירת 4", duration: 4, scale: 1 },
      { instruction: "החזיקו ריאות ריקות לספירת 4", duration: 4, scale: 1 },
    ],
  },
  {
    id: '4-7-8-breathing',
    title: "נשימת הרגעה (4-7-8)",
    icon: Moon,
    explanation: "טכניקה המוכרת כ'תרופת הרגעה טבעית למערכת העצבים'. היא יעילה במיוחד להירדמות מהירה ולהפחתת מתח מיידי.",
    benefits: ["מסייעת להירדמות", "מרגיעה את הגוף והנפש", "מפחיתה חרדה"],
    steps: [
      { instruction: "שאפו דרך האף לספירת 4", duration: 4, scale: 1.2 },
      { instruction: "החזיקו את הנשימה לספירת 7", duration: 7, scale: 1.2 },
      { instruction: "נשפו דרך הפה לספירת 8", duration: 8, scale: 1 },
    ],
  },
  {
    id: 'diaphragmatic-breathing',
    title: "נשימה סרעפתית (נשימת בטן)",
    icon: Leaf,
    explanation: "נשימה עמוקה המפעילה את הסרעפת, מחזקת אותה, ומאפשרת הכנסת כמות גדולה יותר של חמצן. היא מאטה את קצב הלב ומורידה לחץ דם.",
    benefits: ["מחזקת את הסרעפת", "מפחיתה את קצב הלב ולחץ הדם", "מגבירה את תחושת הרוגע"],
    steps: [
      { instruction: "שאפו עמוק לבטן", duration: 4, scale: 1.2 },
      { instruction: "נשפו לאט החוצה", duration: 6, scale: 1 },
    ],
  },
  {
    id: 'resonant-breathing',
    title: "נשימה תהודתית (Coherent Breathing)",
    icon: HeartPulse,
    explanation: "נשימה בקצב של 5-6 נשימות בדקה. קצב זה יוצר תהודה בין קצב הלב, לחץ הדם והגלים המוחיים, ומביא למצב של רגיעה ואיזון.",
    benefits: ["מפחיתה סימפטומים של דיכאון וחרדה", "מגבירה את השונות בקצב הלב (HRV)", "משפרת את מצב הרוח"],
    steps: [
      { instruction: "שאפו לספירת 5", duration: 5, scale: 1.2 },
      { instruction: "נשפו לספירת 5", duration: 5, scale: 1 },
    ],
  },
  {
    id: 'energizing-breath',
    title: "נשימה מעוררת (נשימת האש)",
    icon: Sun,
    explanation: "טכניקת נשימה מהירה המיועדת להגברת האנרגיה והערנות. היא טובה להתחיל איתה את היום או להתגבר על עייפות צהריים.",
    benefits: ["הגברת אנרגיה וחיוניות", "שיפור הריכוז והערנות", "ניקוי רעלים מהגוף"],
    steps: [
      { instruction: "נשיפות קצרות וחדות", duration: 1, scale: 1.1 },
      { instruction: "שאיפות פסיביות", duration: 1, scale: 1 },
    ],
  },
  {
    id: 'pursed-lip-breathing',
    title: "נשיפה בשפתיים קפוצות",
    icon: Shield,
    explanation: "טכניקה המסייעת להאט את הנשימה, להפחית קוצר נשימה ולשחרר אוויר 'כלוא' בריאות. יעילה במיוחד בזמן מאמץ.",
    benefits: ["מקלה על קוצר נשימה", "מרגיעה את מערכת העצבים", "משפרת את יעילות הנשימה"],
    steps: [
      { instruction: "שאפו דרך האף (פה סגור)", duration: 2, scale: 1.2 },
      { instruction: "נשפו בשפתיים קפוצות", duration: 4, scale: 1 },
    ],
  },
    {
    id: 'wim-hof-breathing',
    title: 'נשימת וים הוף',
    icon: Zap,
    explanation: 'טכניקה המורכבת מנשימות עמוקות ומהירות ולאחריהן עצירת נשימה. היא ידועה בהשפעותיה על הגברת האנרגיה, הפחתת דלקתיות וחיזוק המערכת החיסונית.',
    benefits: ['הגברת אנרגיה', 'חיזוק המערכת החיסונית', 'הפחתת דלקות'],
    steps: [
      { instruction: '30 נשימות עמוקות', duration: 30, scale: 1.2 },
      { instruction: 'עצירת נשימה (לאחר נשיפה)', duration: 60, scale: 1 },
      { instruction: 'שאיפת התאוששות', duration: 15, scale: 1.2 },
    ],
  },
  {
    id: 'alternate-nostril-breathing',
    title: 'נשימה לסירוגין (נאדי שודהנה)',
    icon: Brain,
    explanation: 'טכניקת יוגה עתיקה המאזנת בין שני צידי המוח, מרגיעה את מערכת העצבים ומשפרת את תפקוד הנשימה והריכוז.',
    benefits: ['איזון מוחי', 'הפחתת מתח', 'שיפור תפקודי הריאות'],
    steps: [
      { instruction: 'שאפו דרך נחיר שמאל', duration: 4, scale: 1.2 },
      { instruction: 'נשפו דרך נחיר ימין', duration: 6, scale: 1 },
      { instruction: 'שאפו דרך נחיר ימין', duration: 4, scale: 1.2 },
      { instruction: 'נשפו דרך נחיר שמאל', duration: 6, scale: 1 },
    ],
  },
  {
    id: 'lion-breath',
    title: "נשימת אריה (סִימְהַאסַאנַה)",
    icon: Award,
    explanation: 'נשימה משחררת המסייעת להפיג מתח מהפנים והלסת. היא נחשבת למטהרת ומעוררת.',
    benefits: ['שחרור מתח מהפנים והלסת', 'הפגת מתח נפשי', 'הגברת הביטחון העצמי'],
    steps: [
      { instruction: 'שאפו עמוק דרך האף', duration: 3, scale: 1.2 },
      { instruction: 'נשפו בחוזקה דרך הפה עם קול "האא"', duration: 5, scale: 1 },
    ],
  },
  {
    id: 'bellows-breath',
    title: 'נשימת מַפּוּחַ (בַּהסְטְרִיקָה)',
    icon: Coffee,
    explanation: 'נשימה מהירה ומאומצת שמטרתה לנקות את הראש, להמריץ את הגוף ולהעלות את רמת האנרגיה במהירות.',
    benefits: ['ניקוי הסינוסים והריאות', 'המרצה והגברת אנרגיה', 'חידוד החושים'],
    steps: [
      { instruction: 'שאיפה ונשיפה מהירות וחזקות', duration: 2, scale: 1.1 },
      { instruction: 'מנוחה קצרה', duration: 3, scale: 1 },
    ],
  },
];

type AudioCache = { [key: string]: string };

export default function BreathingPage() {
  const [isClient, setIsClient] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState(breathingExercises[0]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [countdown, setCountdown] = useState(selectedExercise.steps[0].duration);
  
  const [explanationAudio, setExplanationAudio] = useState({ url: '', isLoading: false, isPlaying: false });
  const [stepAudio, setStepAudio] = useState({ url: '', isLoading: false });

  const explanationAudioRef = useRef<HTMLAudioElement>(null);
  const stepAudioRef = useRef<HTMLAudioElement>(null);
  const audioCacheRef = useRef<AudioCache>({});


  useEffect(() => {
    setIsClient(true);
  }, []);

  const prefetchExerciseAudio = async (exercise: typeof breathingExercises[0]) => {
    for (const step of exercise.steps) {
      if (!audioCacheRef.current[step.instruction]) {
        try {
          const result = await textToSpeech(step.instruction);
          if (result.media) {
            audioCacheRef.current[step.instruction] = result.media;
          }
        } catch (error) {
          console.error("Failed to prefetch audio for:", step.instruction, error);
        }
      }
    }
  };
  
  // Timer effect
  useEffect(() => {
    if (!isClient) return;
    let timer: NodeJS.Timeout;
    if (isActive) {
      timer = setInterval(() => {
        setCountdown((prevCountdown) => {
          if (prevCountdown > 1) {
            return prevCountdown - 1;
          } else {
            // Move to next step
            const nextStepIndex = (currentStepIndex + 1) % selectedExercise.steps.length;
            setCurrentStepIndex(nextStepIndex);
            return selectedExercise.steps[nextStepIndex].duration;
          }
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isActive, currentStepIndex, selectedExercise, isClient]);


  // Audio generation effect for steps
  useEffect(() => {
    if (isActive && isClient) {
      const currentInstruction = selectedExercise.steps[currentStepIndex].instruction;
      const cachedAudioUrl = audioCacheRef.current[currentInstruction];

      if (cachedAudioUrl) {
        setStepAudio({ url: cachedAudioUrl, isLoading: false });
      } else {
        setStepAudio(prev => ({ ...prev, isLoading: true }));
        textToSpeech(currentInstruction).then(result => {
          if (result.media) {
            audioCacheRef.current[currentInstruction] = result.media;
            setStepAudio({ url: result.media, isLoading: false });
          }
        }).catch(error => {
          console.error("Failed to generate step audio", error);
          setStepAudio(prev => ({ ...prev, isLoading: false }));
        });
      }
    }
  }, [isActive, currentStepIndex, selectedExercise, isClient]);

  // Audio playback effect for steps
  useEffect(() => {
    if (stepAudio.url && stepAudioRef.current && isActive) {
      stepAudioRef.current.play().catch(e => console.error("Error playing step audio:", e));
    }
  }, [stepAudio.url, isActive, currentStepIndex]);


  // Audio Playback for explanation
  useEffect(() => {
    if (explanationAudio.url && explanationAudioRef.current) {
        explanationAudioRef.current.play().catch(e => console.error("Error playing audio:", e));
    }
  }, [explanationAudio.url]);

  const handlePlayExplanationAudio = async (exerciseId: string, text: string) => {
    const isCurrentlyPlaying = explanationAudio.isPlaying && explanationAudioRef.current && !explanationAudioRef.current.paused;

    if (isCurrentlyPlaying) {
      explanationAudioRef.current.pause();
      setExplanationAudio(prev => ({ ...prev, isPlaying: false }));
      return;
    }
    
    // If it's the same audio and it's paused, just play
    if (audioCacheRef.current[text] && explanationAudioRef.current) {
       explanationAudioRef.current.play().catch(e => console.error("Error playing audio:", e));
       setExplanationAudio(prev => ({ ...prev, isPlaying: true }));
       return;
    }
    
    setExplanationAudio({ url: '', isLoading: true, isPlaying: true });

    try {
      const result = await textToSpeech(text);
      if (result.media) {
        audioCacheRef.current[text] = result.media;
        setExplanationAudio({ url: result.media, isLoading: false, isPlaying: true });
      }
    } catch (error) {
      console.error("Failed to generate audio", error);
      setExplanationAudio({ url: '', isLoading: false, isPlaying: false });
    }
  };


  const handleSelectExercise = (exercise: typeof breathingExercises[0]) => {
    setSelectedExercise(exercise);
    resetExercise(exercise);
    prefetchExerciseAudio(exercise);
  };
  
  const handleToggle = () => {
    if (!isActive) {
      // If paused mid-way, just resume
      if(countdown > 0 && countdown < selectedExercise.steps[currentStepIndex].duration) {
         setIsActive(true);
      } else { // If starting fresh or at the end of a step
         resetExercise(selectedExercise, false); // Reset logic without hiding active state
         setIsActive(true);
      }
    } else {
        setIsActive(false);
    }
  };

  const resetExercise = (exercise = selectedExercise, stopActiveState = true) => {
    if(stopActiveState) setIsActive(false);
    setCurrentStepIndex(0);
    setCountdown(exercise.steps[0].duration);
  };
  
  if (!isClient) {
    return null; 
  }

  const currentStep = selectedExercise.steps[currentStepIndex];

  return (
    <div className="container mx-auto p-4 md:p-8">
      {explanationAudio.url && <audio ref={explanationAudioRef} src={explanationAudio.url} onEnded={() => setExplanationAudio(prev => ({...prev, isPlaying: false}))} />}
      {stepAudio.url && <audio ref={stepAudioRef} src={stepAudio.url} />}
      
       <div className="relative text-center mb-10 rounded-lg overflow-hidden">
            <img src="https://placehold.co/1280x300.png" alt="Breathing exercise illustration" className="absolute inset-0 w-full h-full object-cover opacity-30" data-ai-hint="calm breathing illustration" />
            <div className="relative p-8 md:p-12">
                <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit mb-4 border border-primary/20">
                    <Wind className="h-10 w-10 text-primary" />
                </div>
                <h1 className="font-headline text-4xl font-bold">תרגילי נשימה מודרכת</h1>
                <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                    נשימה היא כלי עוצמתי להרגעת הגוף והנפש. בחרו תרגיל והתחילו את המסע לשקט הפנימי.
                </p>
            </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <div className="lg:col-span-8 lg:sticky lg:top-24">
          <Card className="w-full text-center shadow-xl">
            <CardHeader>
               <div className="mx-auto bg-primary/10 rounded-full p-2 w-fit mb-2 border border-primary/20">
                <selectedExercise.icon className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="font-headline text-3xl">{selectedExercise.title}</CardTitle>
              <p className="text-muted-foreground">עקבו אחר ההוראות וההנחיה הקולית</p>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center gap-6 p-8">
              <p className="text-2xl font-bold font-headline h-16 flex items-center">{currentStep.instruction}</p>
              <div className="relative w-52 h-52 flex items-center justify-center">
                <div
                  className={cn(
                    "absolute bg-primary/20 rounded-full transition-transform duration-[2000ms] ease-in-out",
                    isActive ? "w-full h-full" : "w-32 h-32"
                  )}
                  style={{
                    transform: `scale(${isActive ? currentStep.scale : 1})`,
                  }}
                />
                <div className="z-10 text-center">
                  <p className="text-7xl font-mono font-bold text-primary">{countdown}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Button onClick={handleToggle} size="lg" className="w-32">
                  {isActive ? <Pause className="ml-2" /> : <Play className="ml-2" />}
                  {isActive ? "השהה" : "התחל"}
                </Button>
                <Button onClick={() => resetExercise()} size="lg" variant="outline">
                  <RotateCcw className="ml-2" />
                  איפוס
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-4">
            <h2 className="text-2xl font-bold mb-4 text-center lg:text-right">בחר תרגיל נשימה</h2>
            <Accordion type="single" collapsible defaultValue={selectedExercise.id} onValueChange={(value) => {
                const exercise = breathingExercises.find(ex => ex.id === value);
                if (exercise) handleSelectExercise(exercise);
            }}>
                {breathingExercises.map((exercise) => {
                    const Icon = exercise.icon;
                    const isPlaying = explanationAudio.isPlaying;
                    const isLoading = explanationAudio.isLoading;
                    return (
                        <AccordionItem value={exercise.id} key={exercise.id}>
                        <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                            <div className="flex items-center gap-3">
                                <Icon className="h-5 w-5 text-primary"/>
                                {exercise.title}
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="p-4 bg-muted/50 rounded-md">
                            <div className="flex items-start gap-3">
                              <p className="flex-1 mb-4">{exercise.explanation}</p>
                              <Button
                                size="icon"
                                variant="ghost"
                                onClick={() => handlePlayExplanationAudio(exercise.id, exercise.explanation)}
                                disabled={isLoading}
                                className="shrink-0"
                              >
                                {isLoading ? (
                                  <LoaderCircle className="h-5 w-5 animate-spin" />
                                ) : isPlaying ? (
                                    <Pause className="h-5 w-5" />
                                ) : (
                                  <Volume2 className="h-5 w-5 text-primary" />
                                )}
                                <span className="sr-only">נגן הסבר</span>
                              </Button>
                            </div>
                            <h4 className="font-bold mb-2">יתרונות התרגיל:</h4>
                            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground mb-4">
                                {exercise.benefits.map((benefit, i) => <li key={i}>{benefit}</li>)}
                            </ul>
                            <Button onClick={() => handleSelectExercise(exercise)} className="w-full">
                                <Play className="ml-2 h-4 w-4"/> בחר והתחל
                            </Button>
                        </AccordionContent>
                        </AccordionItem>
                    );
                })}
            </Accordion>
        </div>

      </div>
    </div>
  );
}

    