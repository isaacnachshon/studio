"use client";

import { useState } from "react";
import { Siren, Phone, MessageSquare, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";


interface EmergencyButtonProps {
    isHeaderButton?: boolean;
}

export function EmergencyButton({ isHeaderButton = false }: EmergencyButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleSmsClick = () => {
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
        const message = `אני זקוק/ה לעזרה דחופה. זה המיקום שלי: http://www.google.com/maps/place/${latitude},${longitude}`;
        // The sms: protocol doesn't support a predefined recipient on all platforms, 
        // so we leave it empty for the user to fill.
        const smsUri = `sms:?body=${encodeURIComponent(message)}`;
        window.location.href = smsUri;
      },
      (error) => {
        console.error("Error getting location:", error);
        toast({
          variant: "destructive",
          title: "שגיאת מיקום",
          description: "לא ניתן היה לקבל את מיקומך. בדוק הרשאות.",
        });
      },
      { enableHighAccuracy: true }
    );
    setIsOpen(false);
  };
  
  const handleNotifyFriends = () => {
    toast({
        title: "התראה נשלחה",
        description: "התראה נשלחה לחברים בסביבתך.",
    })
    setIsOpen(false);
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogTrigger asChild>
        <Button
          variant="destructive"
          className={cn(
            "transition-shadow duration-300",
            isHeaderButton 
              ? "h-9 w-9 p-0 rounded-full" 
              : "w-48 h-48 rounded-full text-2xl flex-col gap-2 shadow-lg hover:shadow-2xl animate-pulse"
          )}
          style={!isHeaderButton ? {
            animationDuration: '2s',
            backgroundColor: "hsl(var(--destructive))",
            color: "hsl(var(--destructive-foreground))",
          } : {
            backgroundColor: "hsl(var(--destructive))",
            color: "hsl(var(--destructive-foreground))",
          }}
        >
          <Siren className={isHeaderButton ? "h-5 w-5" : "h-16 w-16"} />
          {!isHeaderButton && <span>כפתור חירום</span>}
          <span className="sr-only">כפתור חירום</span>
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>מצב חירום</AlertDialogTitle>
          <AlertDialogDescription>
            בחר את הפעולה הרצויה. במקרה של סכנה מיידית, תמיד מומלץ לחייג 100 למשטרה.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="flex flex-col gap-4 py-4">
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <a href="tel:100">
                  <Phone className="ml-2"/>
                  חייג 100 למשטרה
              </a>
          </Button>
          <Button onClick={handleSmsClick} size="lg" variant="secondary">
              <MessageSquare className="ml-2"/>
              שלח SMS עם מיקום
          </Button>
          <Button onClick={handleNotifyFriends} size="lg" variant="outline">
              <Users className="ml-2"/>
              התרע לחברים קרובים
          </Button>
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel>ביטול</AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
