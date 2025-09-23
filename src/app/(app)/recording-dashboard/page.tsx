
import { LectureCard } from '@/components/lecture-card';
import { ALL_LECTURES } from '@/lib/data';

export default function RecordingDashboardPage() {
  const recordedLectures = ALL_LECTURES.filter((lecture) => !lecture.isLive);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold font-headline">Recording Dashboard</h1>
        <p className="text-lg text-muted-foreground">
          Browse all previously recorded lectures.
        </p>
      </div>

      {recordedLectures.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {recordedLectures.map((lecture) => (
            <LectureCard key={lecture.id} lecture={lecture} />
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground">
          There are no recorded lectures available at the moment.
        </p>
      )}
    </div>
  );
}
