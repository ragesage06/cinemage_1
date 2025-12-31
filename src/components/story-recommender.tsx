'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { RecommendationDisplay } from './recommendation-display';
import type { Movie } from '@/types';
import { getStoryRecommendations } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Sparkles } from 'lucide-react';

const FormSchema = z.object({
  description: z.string().min(10, {
    message: 'Please describe the story or theme in at least 10 characters.',
  }),
});

export function StoryRecommender() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Movie[]>([]);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      description: '',
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setLoading(true);
    setResults([]);

    const response = await getStoryRecommendations(data.description);
    if (response.success && response.data) {
      const moviesWithDetails: Movie[] = response.data.map((title) => {
        const randomImage = PlaceHolderImages[Math.floor(Math.random() * PlaceHolderImages.length)];
        return {
          title,
          synopsis: `A film that captures the essence of "${data.description.substring(0, 40)}...".`,
          imageUrl: randomImage.imageUrl,
          imageHint: randomImage.imageHint,
        };
      });
      setResults(moviesWithDetails);
    } else {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: response.error,
      });
    }

    setLoading(false);
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-semibold tracking-tight">What story are you looking for?</h2>
        <p className="mt-2 text-muted-foreground">
          Describe a plot, theme, or character arc, and let our AI find matching movies.
        </p>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-w-2xl mx-auto">
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Textarea
                    placeholder="e.g., 'a story about a detective in a futuristic city' or 'a movie about finding love in old age'"
                    className="resize-none"
                    rows={4}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex justify-center">
            <Button type="submit" disabled={loading} size="lg">
              <Sparkles className="mr-2 h-4 w-4" />
              {loading ? 'Searching...' : 'Find Movies'}
            </Button>
          </div>
        </form>
      </Form>
      <div className="mt-8">
        <RecommendationDisplay movies={results} loading={loading} recommendationCount={4} />
      </div>
    </div>
  );
}
