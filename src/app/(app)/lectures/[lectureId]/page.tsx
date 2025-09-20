import { notFound } from 'next/navigation';
import { ALL_LECTURES, COURSES } from '@/lib/data';
import { ArrowLeft, Download, FileText, Film, Mic } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function LectureDetailPage({
  params,
}: {
  params: { lectureId: string };
}) {
  const lecture = ALL_LECTURES.find((l) => l.id === params.lectureId);

  if (!lecture) {
    notFound();
  }

  const course = COURSES.find(c => c.id === lecture.courseId);

  return (
    <div className="space-y-8">
      <div>
        {course && (
            <Button asChild variant="ghost" className="mb-4 -ml-4">
                <Link href={`/courses/${course.id}`}>
                    <ArrowLeft className="mr-2" /> Back to {course.title}
                </Link>
            </Button>
        )}
        <div className="flex items-start justify-between">
            <div>
                <h1 className="text-4xl font-bold font-headline">{lecture.title}</h1>
                <p className="text-lg text-muted-foreground mt-1">
                {new Date(lecture.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
            </div>
            {lecture.isLive ? (
                <Badge className="text-base" size="lg"><Mic className="mr-2" /> Live</Badge>
            ) : (
                <Badge className="text-base" size="lg" variant="secondary">Recorded</Badge>
            )}
        </div>
      </div>
      
      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2 text-2xl">
            <Film />
            {lecture.isLive ? 'Live Session' : 'Lecture Recording'}
          </CardTitle>
          <CardDescription>
            {lecture.isLive ? 'The lecture is currently live. Join the audio stream below.' : 'Playback of the recorded lecture. Visuals are kept minimal to save bandwidth.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="aspect-video bg-secondary rounded-lg flex items-center justify-center border">
                <div className="text-center text-secondary-foreground">
                    <Film className="h-16 w-16 mx-auto opacity-50"/>
                    <p className="mt-2 font-semibold">{lecture.isLive ? "Live stream placeholder" : "Video player placeholder"}</p>
                    <p className="text-sm text-muted-foreground">Optimized for low bandwidth</p>
                </div>
            </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Offline Access</CardTitle>
          <CardDescription>
            Download materials to study even without an internet connection.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row gap-4">
            <Button variant="outline">
                <Download className="mr-2" />
                Download Audio (MP3)
            </Button>
            <Button variant="outline">
                <FileText className="mr-2" />
                Download Slides (PDF)
            </Button>
        </CardContent>
      </Card>

    </div>
  );
}