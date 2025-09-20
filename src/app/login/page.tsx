
'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Home } from 'lucide-react';
import Link from 'next/link';
import { LectureSummaryForm } from '@/components/lecture-summary-form';
import { Separator } from '@/components/ui/separator';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="absolute left-4 top-4">
        <Button variant="ghost" asChild>
          <Link href="/dashboard">
            <Home className="mr-2" />
            EduReach
          </Link>
        </Button>
      </div>
      <div className="w-full max-w-5xl space-y-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="text-2xl font-bold font-headline">Login</CardTitle>
              <CardDescription>
                Enter your email below to login to your account.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="m@example.com" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required />
              </div>
            </CardContent>
            <CardFooter className="flex-col gap-4">
              <Button className="w-full">Sign in</Button>
              <div className="text-center text-sm">
                Don&apos;t have an account?{' '}
                <Link href="#" className="underline">
                  Sign up
                </Link>
              </div>
            </CardFooter>
          </Card>
          <div className="space-y-4">
             <div className="text-center md:text-left">
              <h2 className="text-2xl font-bold font-headline">Try a Feature</h2>
              <p className="text-muted-foreground">
                Test our AI-powered lecture summarizer without logging in.
              </p>
            </div>
            <LectureSummaryForm />
          </div>
        </div>
      </div>
    </div>
  );
}
