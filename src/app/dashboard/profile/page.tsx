import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function ProfilePage() {
  return (
    <div className="container mx-auto p-4 md:p-8 flex items-center justify-center min-h-[calc(100vh-8rem)]">
      <Card className="w-full max-w-2xl shadow-xl">
        <CardHeader>
          <div className="flex items-center gap-6">
            <Avatar className="h-24 w-24 border-4 border-primary/20">
              <AvatarImage src="https://placehold.co/100x100.png" alt="User avatar" data-ai-hint="person face" />
              <AvatarFallback>YC</AvatarFallback>
            </Avatar>
            <div>
                <CardTitle className="font-headline text-3xl">הפרופיל שלי</CardTitle>
                <CardDescription>עדכן את פרטיך והעדפות התמיכה שלך.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-6 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">שם פרטי / כינוי</Label>
              <Input id="name" defaultValue="יוסי כהן" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="city">עיר</Label>
              <Input id="city" defaultValue="תל אביב" />
            </div>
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
          <div className="flex justify-end pt-4">
            <Button>שמור שינויים</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
