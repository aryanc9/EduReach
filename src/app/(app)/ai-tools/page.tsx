import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { LectureSummaryForm } from '@/components/lecture-summary-form';
import { QASummaryForm } from '@/components/qa-summary-form';

export default function AIToolsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold font-headline">AI-Powered Tools</h1>
        <p className="text-lg text-muted-foreground">
          Generate concise summaries from lectures and Q&A sessions.
        </p>
      </div>
      <Tabs defaultValue="lecture-summary" className="w-full max-w-3xl mx-auto">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="lecture-summary">Lecture Summarizer</TabsTrigger>
          <TabsTrigger value="qa-summary">Q&amp;A Summarizer</TabsTrigger>
        </TabsList>
        <TabsContent value="lecture-summary">
          <LectureSummaryForm />
        </TabsContent>
        <TabsContent value="qa-summary">
          <QASummaryForm />
        </TabsContent>
      </Tabs>
    </div>
  );
}