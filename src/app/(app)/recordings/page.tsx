import { LectureCard } from '@/components/lecture-card';
import { ALL_LECTURES } from '@/lib/data';

export default function RecordingsPage() {
  const recordedLectures = ALL_LECTURES.filter(lecture => !lecture.isLive);
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold font-headline">All Recordings</h1>
        <p className="text-lg text-muted-foreground">
          Catch up on past lectures from all your courses.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {recordedLectures.map((lecture) => (
          <LectureCard key={lecture.id} lecture={lecture} />
        ))}
      </div>
    </div>
  );
}