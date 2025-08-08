"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Camera } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="container mx-auto p-4 md:p-8 flex items-center justify-center min-h-[calc(100vh-8rem)]">
      <Card className="w-full max-w-4xl shadow-xl">
        <CardHeader>
          <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-right">
            <div className="relative">
                <Avatar className="h-24 w-24 border-4 border-primary/20">
                  <AvatarImage src="https://placehold.co/100x100/FFB6C1/333333.png" alt="User avatar" data-ai-hint="person face" />
                  <AvatarFallback>YC</AvatarFallback>
                </Avatar>
                <Button variant="outline" size="icon" className="absolute -bottom-2 -right-2 rounded-full bg-background hover:bg-muted">
                    <Camera className="h-5 w-5"/>
                    <span className="sr-only">Upload Picture</span>
                </Button>
            </div>
            <div>
                <CardTitle className="font-headline text-3xl">הפרופיל שלי</CardTitle>
                <CardDescription>עדכן את פרטיך והעדפות התמיכה שלך.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-8 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">שם פרטי / כינוי</Label>
              <Input id="name" defaultValue="יוסי כהן" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="city">עיר</Label>
              <Input id="city" defaultValue="תל אביב" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">מספר טלפון</Label>
              <Input id="phone" type="tel" defaultValue="050-1234567" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="marital-status">מצב משפחתי</Label>
              <Select defaultValue="single">
                <SelectTrigger id="marital-status">
                  <SelectValue placeholder="בחר מצב משפחתי" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single">רווק/ה</SelectItem>
                  <SelectItem value="married">נשוי/ה</SelectItem>
                  <SelectItem value="divorced">גרוש/ה</SelectItem>
                  <SelectItem value="widowed">אלמן/ה</SelectItem>
                </SelectContent>
              </Select>
            </div>
             <div className="space-y-2">
              <Label htmlFor="workplace">חברה / מקום עבודה</Label>
              <Input id="workplace" defaultValue="ללא" />
            </div>
             <div className="space-y-2">
              <Label htmlFor="children">מספר ילדים</Label>
              <Input id="children" type="number" min="0" defaultValue="0" />
            </div>
          </div>
          
          <div className="border-t pt-8">
            <h3 className="text-xl font-semibold mb-4">העדפות אישיות להתקשרות</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 <div className="space-y-2">
                    <Label htmlFor="contact-days">ימים מועדפים</Label>
                    <Select>
                      <SelectTrigger id="contact-days">
                        <SelectValue placeholder="בחר ימים" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">כל השבוע</SelectItem>
                        <SelectItem value="weekdays">ימי חול</SelectItem>
                        <SelectItem value="weekends">סוף שבוע</SelectItem>
                      </SelectContent>
                    </Select>
                 </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-time">שעות מועדפות</Label>
                    <Select>
                      <SelectTrigger id="contact-time">
                        <SelectValue placeholder="בחר שעות" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">כל שעה</SelectItem>
                        <SelectItem value="morning">בוקר (09:00-12:00)</SelectItem>
                        <SelectItem value="afternoon">צהריים (12:00-17:00)</SelectItem>
                        <SelectItem value="evening">ערב (17:00-21:00)</SelectItem>
                      </SelectContent>
                    </Select>
                 </div>
                 <div className="space-y-2">
                    <Label htmlFor="support-preference">העדפות תמיכה</Label>
                    <Select defaultValue="all">
                      <SelectTrigger id="support-preference">
                        <SelectValue placeholder="בחר העדפת תמיכה" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">הכל</SelectItem>
                        <SelectItem value="group">תמיכה קבוצתית</SelectItem>
                        <SelectItem value="personal">תמיכה אישית</SelectItem>
                        <SelectItem value="male">גברים בלבד</SelectItem>
                        <SelectItem value="female">נשים בלבד</SelectItem>
                      </SelectContent>
                    </Select>
                 </div>
             </div>
          </div>

          <div className="flex justify-end pt-4">
            <Button size="lg">שמור שינויים</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
