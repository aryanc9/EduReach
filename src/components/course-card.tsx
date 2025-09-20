import Image from 'next/image';
import Link from 'next/link';
import type { Course } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

type CourseCardProps = {
  course: Course;
};

export function CourseCard({ course }: CourseCardProps) {
  const placeholder = PlaceHolderImages.find(p => p.id === course.imageId);

  return (
    <Card className="flex flex-col group overflow-hidden">
        {placeholder && (
          <div className="relative aspect-video overflow-hidden">
            <Image
              src={placeholder.imageUrl}
              alt={placeholder.description}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              data-ai-hint={placeholder.imageHint}
            />
          </div>
        )}
      <CardHeader className="flex-grow">
        <CardTitle className="font-headline text-xl mb-1">{course.title}</CardTitle>
        <CardDescription>By {course.lecturer}</CardDescription>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
          {course.description}
        </p>
      </CardHeader>
      <CardFooter>
        <Button asChild variant="secondary" className="w-full">
          <Link href={`/courses/${course.id}`}>
            View Course <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}