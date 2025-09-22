import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { LectureSummaryForm } from '@/components/lecture-summary-form';
import { QASummaryForm } from '@/components/qa-summary-form';
import { FlashcardGeneratorForm } from '@/components/flashcard-generator-form';

export default function AIToolsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold font-headline">AI-Powered Tools</h1>
        <p className="text-lg text-muted-foreground">
          Enhance your learning with summaries, Q&A insights, and flashcards.
        </p>
      </div>
      <Tabs defaultValue="lecture-summary" className="w-full max-w-3xl mx-auto">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="lecture-summary">Lecture Summarizer</TabsTrigger>
          <TabsTrigger value="qa-summary">Q&amp;A Summarizer</TabsTrigger>
          <TabsTrigger value="flashcard-generator">Flashcard Generator</TabsTrigger>
        </TabsList>
        <TabsContent value="lecture-summary">
          <LectureSummaryForm />
        </TabsContent>
        <TabsContent value="qa-summary">
          <QASummaryForm />
        </TabsContent>
        <TabsContent value="flashcard-generator">
          <FlashcardGeneratorForm />
        </TabsContent>
      </Tabs>
    </div>
  );
}
