'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { RecommendationDisplay } from './recommendation-display';
import type { Movie } from '@/types';
import { getMoodRecommendations } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Smile, Zap, Heart, BrainCircuit, Drama, Laugh } from 'lucide-react';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

const moods = [
  { label: 'Uplifting', value: 'uplifting', icon: Smile },
  { label: 'Thrilling', value: 'thrilling', icon: Zap },
  { label: 'Heartwarming', value: 'heartwarming', icon: Heart },
  { label: 'Mind-Bending', value: 'mind-bending', icon: BrainCircuit },
  { label: 'Dramatic', value: 'dramatic', icon: Drama },
  { label: 'Funny', value: 'funny', icon: Laugh },
];

export function MoodRecommender() {
  const [loading, setLoading] = useState<string | null>(null);
  const [results, setResults] = useState<Movie[]>([]);
  const { toast } = useToast();

  const handleMoodSelect = async (mood: string) => {
    setLoading(mood);
    setResults([]);

    const response = await getMoodRecommendations(mood);

    if (response.success && response.data) {
      const moviesWithImages: Movie[] = response.data.map((movie) => {
        // Since the AI doesn't give us images, we'll randomly assign some placeholders.
        const randomImage = PlaceHolderImages[Math.floor(Math.random() * PlaceHolderImages.length)];
        return {
          ...movie,
          imageUrl: randomImage.imageUrl,
          imageHint: randomImage.imageHint,
        };
      });
      setResults(moviesWithImages);
    } else {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: response.error,
      });
    }

    setLoading(null);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-semibold tracking-tight">How are you feeling today?</h2>
        <p className="mt-2 text-muted-foreground">Select a mood to get personalized movie recommendations.</p>
      </div>
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex w-max space-x-4 p-4 justify-center mx-auto">
          {moods.map((mood) => {
            const Icon = mood.icon;
            return (
              <Button
                key={mood.value}
                variant={loading === mood.value ? 'default' : 'secondary'}
                onClick={() => handleMoodSelect(mood.value)}
                className="h-28 w-28 text-sm transition-all duration-300 transform hover:scale-105 flex-col gap-2"
                disabled={!!loading}
              >
                <Icon className={cn('h-6 w-6', loading === mood.value && 'animate-pulse')} />
                <span>{loading === mood.value ? 'Thinking...' : mood.label}</span>
              </Button>
            );
          })}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
      <div className="mt-8">
        <RecommendationDisplay movies={results} loading={!!loading} recommendationCount={4} />
      </div>
    </div>
  );
}
