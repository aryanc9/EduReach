
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ALL_LECTURES, COURSES } from '@/lib/data';
import Link from 'next/link';
import { ArrowRight, BookOpen, Mic, PlaySquare, Vote } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function DashboardPage() {
  const liveLecture = ALL_LECTURES.find((lecture) => lecture.isLive);
  const recentLectures = ALL_LECTURES.filter((l) => !l.isLive).slice(0, 2);
  const [pollVoted, setPollVoted] = useState(false);
  const [selectedPollOption, setSelectedPollOption] = useState('option-one');
  const { toast } = useToast();

  const handleVote = () => {
    setPollVoted(true);
    toast({
        title: "Vote Submitted!",
        description: "Thank you for your feedback."
    })
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-4xl font-bold font-headline">Welcome Back!</h1>
        <p className="text-muted-foreground">
          Here's a snapshot of your learning journey today.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {liveLecture && (
          <Card className="lg:col-span-2 bg-gradient-to-br from-primary/10 to-background shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Mic className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="font-headline text-2xl">
                    Live Session in Progress
                  </CardTitle>
                  <CardDescription>
                    {liveLecture.title} is happening now!
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p>
                Join the live audio stream and participate in the lecture.
                Visuals are optimized for your connection.
              </p>
            </CardContent>
            <CardFooter>
              <Button asChild>
                <Link href={`/lectures/${liveLecture.id}`}>
                  Join Now <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        )}

        <Card className="shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Vote className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="font-headline text-2xl">Quick Poll</CardTitle>
                <CardDescription>
                  What topic should we cover next?
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {pollVoted ? (
              <p className="text-center font-medium text-primary">Thank you for voting!</p>
            ) : (
              <RadioGroup
                defaultValue={selectedPollOption}
                onValueChange={setSelectedPollOption}
                className="gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="option-one" id="option-one" />
                  <Label htmlFor="option-one">Advanced AI Concepts</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="option-two" id="option-two" />
                  <Label htmlFor="option-two">Practical VLSI Labs</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="option-three" id="option-three" />
                  <Label htmlFor="option-three">Renewable Energy Case Studies</Label>
                </div>
              </RadioGroup>
            )}
          </CardContent>
          <CardFooter>
            <Button variant="outline" onClick={handleVote} disabled={pollVoted}>
              Submit Vote
            </Button>
          </CardFooter>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-3xl font-bold font-headline">Recent Recordings</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {recentLectures.map((lecture) => (
            <Card key={lecture.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="font-headline text-xl">
                      {lecture.title}
                    </CardTitle>
                    <CardDescription>
                      From: {lecture.courseTitle}
                    </CardDescription>
                  </div>
                  <Badge variant="secondary">Recorded</Badge>
                </div>
              </CardHeader>
              <CardFooter>
                <Button asChild variant="secondary" size="sm">
                  <Link href={`/lectures/${lecture.id}`}>
                    <PlaySquare className="mr-2" /> Watch Now
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-3xl font-bold font-headline">Explore Courses</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {COURSES.slice(0, 2).map((course) => (
            <Card key={course.id}>
              <CardHeader>
                <CardTitle className="font-headline text-xl">{course.title}</CardTitle>
                <CardDescription>{course.lecturer}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-2">{course.description}</p>
              </CardContent>
              <CardFooter>
                <Button asChild variant="outline" size="sm">
                  <Link href={`/courses/${course.id}`}>
                    <BookOpen className="mr-2" /> View Course
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="text-center pt-4">
            <Button asChild variant="link">
                <Link href="/courses">View All Courses <ArrowRight className="ml-2"/></Link>
            </Button>
        </div>
      </div>
    </div>
  );
}
