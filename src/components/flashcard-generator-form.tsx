'use client';

import { useActionState, useEffect, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { generateFlashcardsAction } from '@/lib/actions';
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
import { Loader2, Sparkles, Copy, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ALL_LECTURES } from '@/lib/data';
import { Label } from './ui/label';
import { AnimatePresence, motion } from 'framer-motion';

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
          Generate Flashcards
        </>
      )}
    </Button>
  );
}

function Flashcard({ term, definition }: { term: string; definition: string }) {
    const [isFlipped, setIsFlipped] = useState(false);
  
    return (
      <div
        className="w-full h-48 [perspective:1000px] cursor-pointer"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <motion.div
          className="relative w-full h-full [transform-style:preserve-3d]"
          initial={false}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Front of card */}
          <div className="absolute w-full h-full [backface-visibility:hidden] bg-card border rounded-lg flex items-center justify-center p-4">
            <h3 className="text-xl font-semibold text-center">{term}</h3>
          </div>
  
          {/* Back of card */}
          <div className="absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-secondary rounded-lg flex items-center justify-center p-4">
            <p className="text-center text-secondary-foreground">{definition}</p>
          </div>
        </motion.div>
      </div>
    );
  }

export function FlashcardGeneratorForm() {
  const initialState = { message: '', errors: {}, flashcards: [] };
  const [state, dispatch] = useActionState(generateFlashcardsAction, initialState);
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (state?.message && state.message !== 'success') {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  const handleCopy = () => {
    if (!state?.flashcards || state.flashcards.length === 0) return;

    const textToCopy = state.flashcards.map(fc => `Term: ${fc.term}\nDefinition: ${fc.definition}`).join('\n\n');
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    toast({ title: 'Copied to Clipboard!' });
    setTimeout(() => setCopied(false), 2000);
  };

  const defaultContent = ALL_LECTURES[1]?.lectureContent || '';

  return (
    <Card>
      <form action={dispatch}>
        <CardHeader>
          <CardTitle>Flashcard Generator</CardTitle>
          <CardDescription>
            Paste lecture content below to generate interactive flashcards for studying.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="content">Lecture Content</Label>
            <Textarea
              id="content"
              name="content"
              placeholder="Paste lecture transcript here..."
              rows={8}
              defaultValue={defaultContent}
              aria-describedby="content-error"
            />
             {state?.errors?.content && (
              <p id="content-error" className="text-sm font-medium text-destructive">
                {state.errors.content[0]}
              </p>
            )}
          </div>

          {state?.flashcards && state.flashcards.length > 0 && (
            <Card className="bg-secondary/50">
                <CardHeader className='flex-row items-center justify-between'>
                    <CardTitle className="flex items-center gap-2 text-lg font-headline">
                        Generated Flashcards
                    </CardTitle>
                    <Button type="button" variant="ghost" size="icon" onClick={handleCopy}>
                        {copied ? <Check className="text-green-500" /> : <Copy />}
                        <span className="sr-only">Copy Flashcards</span>
                    </Button>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <AnimatePresence>
                        {state.flashcards.map((flashcard, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Flashcard term={flashcard.term} definition={flashcard.definition} />
                            </motion.div>
                        ))}
                        </AnimatePresence>
                    </div>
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
