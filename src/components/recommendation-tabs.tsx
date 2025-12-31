'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MoodRecommender } from '@/components/mood-recommender';
import { StoryRecommender } from '@/components/story-recommender';
import { GenreFilter } from '@/components/genre-filter';

export function RecommendationTabs() {
  return (
    <Tabs defaultValue="mood" className="w-full">
      <TabsList className="grid w-full grid-cols-3 bg-card border h-16">
        <TabsTrigger value="mood" className="text-base gap-2 data-[state=active]:bg-primary/20 data-[state=active]:text-primary-foreground data-[state=active]:shadow-inner">
          <span role="img" aria-label="music notes" className="text-2xl">🎶</span> By Mood
        </TabsTrigger>
        <TabsTrigger value="story" className="text-base gap-2 data-[state=active]:bg-primary/20 data-[state=active]:text-primary-foreground data-[state=active]:shadow-inner">
          <span role="img" aria-label="open book" className="text-2xl">📖</span> By Story
        </TabsTrigger>
        <TabsTrigger value="genre" className="text-base gap-2 data-[state=active]:bg-primary/20 data-[state=active]:text-primary-foreground data-[state=active]:shadow-inner">
          <span role="img" aria-label="film projector" className="text-2xl">📽️</span> By Genre
        </TabsTrigger>
      </TabsList>
      <TabsContent value="mood" className="mt-6">
        <MoodRecommender />
      </TabsContent>
      <TabsContent value="story" className="mt-6">
        <StoryRecommender />
      </TabsContent>
      <TabsContent value="genre" className="mt-6">
        <GenreFilter />
      </TabsContent>
    </Tabs>
  );
}
