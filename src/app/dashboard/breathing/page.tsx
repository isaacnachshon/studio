"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wind, Play, Pause, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

const breathingSteps = [
  { instruction: "שאפו באיטיות דרך האף", duration: 4, scale: 1.5 },
  { instruction: "החזיקו את האוויר", duration: 4, scale: 1.5 },
  { instruction: "נשפו באיטיות דרך הפה", duration: 6, scale: 1 },
  { instruction: "המתינו בשקט", duration: 2, scale: 1 },
];

export default function BreathingPage() {
  const [isClient, setIsClient] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [countdown, setCountdown] = useState(breathingSteps[0].duration);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isActive) {
      timer = setInterval(() => {
        setCountdown((prevCountdown) => {
          if (prevCountdown > 1) {
            return prevCountdown - 1;
          } else {
            const nextStepIndex = (currentStepIndex + 1) % breathingSteps.length;
            setCurrentStepIndex(nextStepIndex);
            return breathingSteps[nextStepIndex].duration;
          }
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isActive, currentStepIndex]);

  const handleToggle = () => {
    if (!isActive) {
        // Reset to start
        if(countdown === 0) resetExercise();
        setIsActive(true);
    } else {
        setIsActive(false);
    }
  };

  const resetExercise = () => {
    setIsActive(false);
    setCurrentStepIndex(0);
    setCountdown(breathingSteps[0].duration);
  };
  
  if (!isClient) {
    return null; 
  }

  const currentStep = breathingSteps[currentStepIndex];

  return (
    <div className="container mx-auto p-4 md:p-8 flex items-center justify-center min-h-[calc(100vh-8rem)]">
      <Card className="w-full max-w-2xl text-center shadow-xl">
        <CardHeader>
          <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit mb-4 border border-primary/20">
            <Wind className="h-10 w-10 text-primary" />
          </div>
          <CardTitle className="font-headline text-3xl">תרגול נשימה מודרך</CardTitle>
          <p className="text-muted-foreground">עקבו אחר ההוראות כדי להגיע לרגיעה</p>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center gap-8 p-8">
          <div className="relative w-64 h-64 flex items-center justify-center">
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
              <p className="text-2xl font-bold font-headline mb-2">{currentStep.instruction}</p>
              <p className="text-6xl font-mono font-bold text-primary">{countdown}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <Button onClick={handleToggle} size="lg" className="w-32">
              {isActive ? <Pause className="ml-2" /> : <Play className="ml-2" />}
              {isActive ? "השהה" : "התחל"}
            </Button>
            <Button onClick={resetExercise} size="lg" variant="outline">
              <RotateCcw className="ml-2" />
              איפוס
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
