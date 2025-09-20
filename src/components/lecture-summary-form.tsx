'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { generateLectureSummary } from '@/lib/actions';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { FileText, Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ALL_LECTURES } from '@/lib/data';
import { Label } from './ui/label';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2" />
          Generate Summary
        </>
      )}
    </Button>
  );
}

export function LectureSummaryForm() {
  const initialState = { message: '', errors: {}, summary: '' };
  const [state, dispatch] = useActionState(generateLectureSummary, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.message && state.message !== 'success') {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  const defaultContent = ALL_LECTURES[0]?.lectureContent || '';

  return (
    <Card>
      <form action={dispatch}>
        <CardHeader>
          <CardTitle>Lecture Summarizer</CardTitle>
          <CardDescription>
            Paste the content of a lecture below to get a key-point summary.
            This is ideal for quick revisions.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="content">Lecture Content</Label>
            <Textarea
              id="content"
              name="content"
              placeholder="Paste lecture transcript here..."
              rows={10}
              defaultValue={defaultContent}
              aria-describedby="content-error"
            />
             {state?.errors?.content && (
              <p id="content-error" className="text-sm font-medium text-destructive">
                {state.errors.content[0]}
              </p>
            )}
          </div>

          {state?.summary && (
            <Card className="bg-secondary/50">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg font-headline">
                        <FileText />
                        Generated Summary
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="whitespace-pre-wrap">{state.summary}</p>
                </CardContent>
            </Card>
          )}

        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
}
