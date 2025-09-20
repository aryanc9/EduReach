import { notFound } from 'next/navigation';
import { COURSES } from '@/lib/data';
import { LectureCard } from '@/components/lecture-card';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function CourseDetailPage({
  params,
}: {
  params: { courseId: string };
}) {
  const course = COURSES.find((c) => c.id === params.courseId);

  if (!course) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div>
        <Button asChild variant="ghost" className="mb-4 -ml-4">
          <Link href="/courses">
            <ArrowLeft className="mr-2" /> Back to Courses
          </Link>
        </Button>
        <h1 className="text-4xl font-bold font-headline">{course.title}</h1>
        <p className="text-xl text-muted-foreground mt-2">Taught by {course.lecturer}</p>
        <p className="mt-4 max-w-3xl text-lg">{course.description}</p>
      </div>
      <div className="space-y-4">
        <h2 className="text-3xl font-bold font-headline">Lectures</h2>
        {course.lectures.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {course.lectures.map((lecture) => (
              <LectureCard key={lecture.id} lecture={lecture} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">
            No lectures scheduled for this course yet.
          </p>
        )}
      </div>
    </div>
  );
}