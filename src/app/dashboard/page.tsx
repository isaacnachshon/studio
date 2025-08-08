import Link from "next/link";
import {
  ArrowLeft,
  Wind,
  BrainCircuit,
  PersonStanding,
  MessagesSquare,
  HelpCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EmergencyButton } from "@/components/emergency-button";

const featureCards = [
  {
    title: "תרגילי נשימה",
    description: "תרגילים להרגעה והפחתת לחץ.",
    href: "/dashboard/breathing",
    icon: Wind,
  },
  {
    title: "מדיטציה מודרכת",
    description: "מצא שקט פנימי והתחבר לעצמך.",
    href: "/dashboard/meditation",
    icon: BrainCircuit,
  },
  {
    title: "תרגילי יוגה",
    description: "שחרר מתחים פיזיים ונפשיים.",
    href: "/dashboard/yoga",
    icon: PersonStanding,
  },
  {
    title: "שיחה פתוחה",
    description: "שתף ותתחבר עם אחרים באופן אנונימי.",
    href: "/dashboard/chat",
    icon: MessagesSquare,
  },
  {
    title: "כלים לחרדה",
    description: "סיוע ומשאבים להתמודדות.",
    href: "/dashboard/support",
    icon: HelpCircle,
  },
];

export default function DashboardPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          ברוך השב, יוסי
        </h1>
        <p className="text-muted-foreground">אנחנו כאן בשבילך. מה תרצה לעשות היום?</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        <div className="lg:col-span-1 flex justify-center items-center h-full">
          <EmergencyButton />
        </div>

        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {featureCards.map((feature) => (
            <Card
              key={feature.title}
              className="hover:shadow-lg hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-1"
            >
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className="p-3 rounded-full bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">{feature.description}</CardDescription>
                <Button variant="ghost" asChild className="w-full justify-end text-primary hover:text-primary">
                  <Link href={feature.href}>
                    המשך <ArrowLeft className="mr-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
