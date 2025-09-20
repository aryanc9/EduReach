import { CourseCard } from '@/components/course-card';
import { COURSES } from '@/lib/data';

export default function CoursesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold font-headline">Courses</h1>
        <p className="text-lg text-muted-foreground">
          Browse our catalog of available courses.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {COURSES.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}