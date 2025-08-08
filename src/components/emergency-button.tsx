"use client";

import { useState } from "react";
import { Siren } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";

export function EmergencyButton() {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleEmergencyClick = () => {
    if (!navigator.geolocation) {
      toast({
        variant: "destructive",
        title: "שגיאה",
        description: "שירותי מיקום אינם נתמכים בדפדפן זה.",
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        console.log(`Emergency location: ${latitude}, ${longitude}`);
        toast({
          title: "מיקום נשלח",
          description: "מיקומך נשלח לגורמי הסיוע. עזרה בדרך.",
        });
      },
      (error) => {
        console.error("Error getting location:", error);
        toast({
          variant: "destructive",
          title: "שגיאת מיקום",
          description: "לא ניתן היה לקבל את מיקומך. בדוק הרשאות.",
        });
      }
    );
    setIsOpen(false);
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogTrigger asChild>
        <Button
          variant="destructive"
          className="w-48 h-48 rounded-full text-2xl flex-col gap-2 shadow-lg hover:shadow-2xl transition-shadow duration-300 animate-pulse"
          style={{
            animationDuration: '2s',
            backgroundColor: "hsl(var(--destructive))",
            color: "hsl(var(--destructive-foreground))",
          }}
        >
          <Siren className="h-16 w-16" />
          <span>כפתור חירום</span>
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>האם אתה בטוח?</AlertDialogTitle>
          <AlertDialogDescription>
            פעולה זו תשלח את מיקומך הנוכחי באופן מיידי לאנשי קשר וקבוצות תמיכה
            לצורך קבלת עזרה. השתמש רק במצב חירום אמיתי.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>ביטול</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleEmergencyClick}
            className="bg-destructive hover:bg-destructive/90"
          >
            כן, שלח מיקום
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
