import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LogoIcon } from '@/components/logo-icon';

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 48 48"
    width="24px"
    height="24px"
  >
    <path
      fill="#FFC107"
      d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
    />
    <path
      fill="#FF3D00"
      d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
    />
    <path
      fill="#4CAF50"
      d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
    />
    <path
      fill="#1976D2"
      d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C42.012,35.846,44,30.138,44,24C44,22.659,43.862,21.35,43.611,20.083z"
    />
  </svg>
);

export default function LoginPage() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://placehold.co/1920x1080.png')] bg-cover bg-center opacity-20" data-ai-hint="calm illustration"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
        
        <Card className="w-full max-w-md z-10 shadow-2xl bg-card/80 backdrop-blur-sm">
            <CardHeader className="text-center">
                <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit mb-4 border border-primary/20">
                    <LogoIcon className="h-12 w-12 text-primary"/>
                </div>
                <CardTitle className="font-headline text-3xl">הבית של יהלומי הקרב בישראל</CardTitle>
                <p className="text-2xl font-bold text-primary pt-2">דבר איתי אחי</p>
                <CardDescription className="pt-2">מקום רגוע ובטוח לחברים, לתמיכה ושיתוף.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 p-6">
                <Button asChild size="lg" className="w-full">
                    <Link href="/dashboard">
                        <GoogleIcon className="mr-2 h-6 w-6"/>
                        התחברות עם גוגל
                    </Link>
                </Button>
                <Button asChild variant="secondary" size="lg" className="w-full">
                    <Link href="/dashboard">
                        התחברות עם מספר טלפון
                    </Link>
                </Button>
            </CardContent>
        </Card>
    </main>
  );
}
