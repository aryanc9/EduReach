import Link from 'next/link';
import type { Lecture } from '@/lib/data';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Mic, PlaySquare } from 'lucide-react';

type LectureCardProps = {
  lecture: Lecture;
};

export function LectureCard({ lecture }: LectureCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
            <CardTitle className="font-headline text-lg mb-1">{lecture.title}</CardTitle>
            {lecture.isLive ? (
            <Badge>
                <Mic className="mr-2 h-3 w-3" />
                Live
            </Badge>
            ) : (
            <Badge variant="secondary">Recorded</Badge>
            )}
        </div>
        <div className="flex gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            <span>{new Date(lecture.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            <span>{lecture.duration}</span>
          </div>
        </div>
      </CardHeader>
      <CardFooter>
        <Button asChild className="w-full" variant={lecture.isLive ? 'default' : 'secondary'}>
          <Link href={`/lectures/${lecture.id}`}>
            {lecture.isLive ? <Mic className="mr-2"/> : <PlaySquare className="mr-2" />}
            {lecture.isLive ? 'Join Live Session' : 'Watch Recording'}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
