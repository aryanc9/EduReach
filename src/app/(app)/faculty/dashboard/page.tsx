
'use client';

import { useState } from 'react';
import { ALL_LECTURES } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Mic, Video } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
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
} from "@/components/ui/alert-dialog"


export default function FacultyDashboardPage() {
  const [lectures, setLectures] = useState(ALL_LECTURES);
  const { toast } = useToast();

  const liveLecture = lectures.find(l => l.isLive);

  const handleGoLiveClick = (lectureId: string) => {
    if (liveLecture && liveLecture.id !== lectureId) {
        toast({
            variant: 'destructive',
            title: 'Another lecture is already live',
            description: 'Please end the current live session before starting a new one.',
        });
        return false; // Indicate that we should not proceed
    }
    return true; // Indicate that we can proceed
  }

  const toggleLiveStatus = (lectureId: string) => {
    // Check again before toggling, in case state changed
    const currentLiveLecture = lectures.find(l => l.isLive);
    const targetLecture = lectures.find(l => l.id === lectureId);

    if (!targetLecture) return;

    // If we are trying to start a lecture while another is live
    if (currentLiveLecture && currentLiveLecture.id !== lectureId && !targetLecture.isLive) {
        toast({
            variant: 'destructive',
            title: 'Another lecture is already live',
            description: 'Please end the current live session before starting a new one.',
        });
        return;
    }

    setLectures(prevLectures =>
      prevLectures.map(l => {
        if (l.id === lectureId) {
            const wasLive = l.isLive;
            toast({
                title: wasLive ? 'Session Ended' : 'Lecture is Now Live!',
                description: wasLive ? `${l.title} has ended.` : `${l.title} is now live for students to join.`,
            });
          return { ...l, isLive: !l.isLive };
        }
        // Ensure only one lecture is live at a time
        if (l.id !== lectureId && l.isLive && !targetLecture.isLive) {
            return { ...l, isLive: false };
        }
        return l;
      })
    );
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold font-headline">Faculty Dashboard</h1>
        <p className="text-lg text-muted-foreground">
          Manage your lectures and go live.
        </p>
      </div>

      {liveLecture && (
          <Card className="bg-destructive/10 border-destructive">
              <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Mic className="text-destructive"/>
                    Live Session in Progress
                  </CardTitle>
                  <CardDescription>
                      {liveLecture.title} is currently live. Students can now join the session.
                  </CardDescription>
              </CardHeader>
              <CardFooter className="gap-4">
                  <Button asChild>
                      <Link href={`/lectures/${liveLecture.id}`}>
                        Join Session <ArrowRight className="ml-2"/>
                      </Link>
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive">
                          End Session
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure you want to end this session?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This will end the live session for all participants.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => toggleLiveStatus(liveLecture.id)}>
                          Continue
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
              </CardFooter>
          </Card>
      )}

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Scheduled Lectures</CardTitle>
            <Button asChild>
              <Link href="/faculty/schedule">
                Schedule New Lecture
              </Link>
            </Button>
          </div>
          <CardDescription>
            Here are all your upcoming and past lectures.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {lectures.map(lecture => (
                <TableRow key={lecture.id}>
                  <TableCell className="font-medium">{lecture.title}</TableCell>
                  <TableCell>{lecture.courseTitle}</TableCell>
                  <TableCell>{new Date(lecture.date).toLocaleDateString()}</TableCell>
                  <TableCell>
                    {lecture.isLive ? (
                      <Badge><Mic className="mr-2 h-3 w-3"/>Live</Badge>
                    ) : (
                      <Badge variant="secondary"><Video className="mr-2 h-3 w-3"/>Recorded</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                         <Button
                            variant={lecture.isLive ? 'destructive' : 'outline'}
                            size="sm"
                            onClick={(e) => {
                                if (liveLecture && !lecture.isLive) {
                                    e.preventDefault();
                                    handleGoLiveClick(lecture.id);
                                }
                            }}
                          >
                           {lecture.isLive ? 'End Session' : 'Go Live'}
                          </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure you want to {lecture.isLive ? 'end this session' : 'go live'}?</AlertDialogTitle>
                          <AlertDialogDescription>
                            {lecture.isLive
                              ? 'This will end the live session for all participants.'
                              : 'This will start the lecture and notify students to join.'
                            }
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => toggleLiveStatus(lecture.id)}>
                            Continue
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
