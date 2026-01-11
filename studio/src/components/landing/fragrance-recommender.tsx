'use client';

import { useFormStatus } from 'react-dom';
import { useActionState, useEffect } from 'react';
import { getRecommendations } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Bot } from 'lucide-react';

import type { RecommenderState } from '@/app/actions';

const initialState: RecommenderState = {
  recommendations: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors duration-200 hover:bg-primary/90 sm:w-auto"
    >
      {pending ? 'Getting Recommendations...' : 'Find My Scent'}
    </Button>
  );
}

export function FragranceRecommender() {
  const [state, formAction] = useActionState(getRecommendations as any, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
  }, [state.error, toast]);

  return (
    <section id="recommender" className="bg-background py-20 sm:py-24 lg:py-32">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
          <span className="inline-flex items-center rounded-full border border-primary/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-primary/70">
            AI Assistant
          </span>
          <h2 className="font-headline text-3xl font-semibold text-primary sm:text-4xl">
            Personalized Fragrance Finder
          </h2>
          <p className="text-base text-foreground/75 sm:text-lg">
            Describe your desired scent profile, mood, and favorite notes. Our AI will curate recommendations just for you.
          </p>
        </div>

        <Card className="mx-auto w-full max-w-3xl border border-border/60 bg-card/90 shadow-sm">
          <CardHeader className="items-center gap-3 text-center">
            <Bot className="h-10 w-10 text-primary" />
            <CardDescription className="text-sm text-foreground/70 sm:text-base">
              Share what you love—and what you don’t—and we’ll craft tailored perfume suggestions for every occasion.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form action={formAction} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="preferences" className="sr-only">
                  Your Preferences
                </Label>
                <Textarea
                  id="preferences"
                  name="preferences"
                  placeholder="Tell us about the scents you love, when you wear them, and any notes you want us to include or avoid."
                  rows={6}
                  className="min-h-[160px] resize-y bg-background/80"
                  required
                />
              </div>
              <div className="flex justify-center">
                <SubmitButton />
              </div>
            </form>

            {state.recommendations && (
              <div className="rounded-2xl border border-primary/20 bg-background/80 p-6">
                <h3 className="font-headline text-xl text-primary sm:text-2xl">Your Personalized Recommendations</h3>
                <p className="mt-3 whitespace-pre-wrap text-sm text-foreground/80 sm:text-base">
                  {state.recommendations}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
