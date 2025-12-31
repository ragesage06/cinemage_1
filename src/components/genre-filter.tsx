'use client';

import { useState, useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { RecommendationDisplay } from './recommendation-display';
import type { Movie } from '@/types';
import { genres, mockMovies } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

export function GenreFilter() {
  const [selectedGenre, setSelectedGenre] = useState<string>(genres[0]);
  const [filteredMovies, setFilteredMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  const moviesWithImages = useMemo(() => {
    const imageMap = new Map(PlaceHolderImages.map(img => [img.id, img]));
    return mockMovies.map(movie => {
      const image = imageMap.get(movie.imageId) || PlaceHolderImages[0];
      return {
        ...movie,
        imageUrl: image.imageUrl,
        imageHint: image.imageHint,
      };
    });
  }, []);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      if (selectedGenre === 'All') {
        setFilteredMovies(moviesWithImages);
      } else {
        const newFilteredMovies = moviesWithImages.filter(
          (movie) => movie.genre === selectedGenre
        );
        setFilteredMovies(newFilteredMovies);
      }
      setLoading(false);
    }, 300); // Simulate network delay

    return () => clearTimeout(timer);
  }, [selectedGenre, moviesWithImages]);

  const allGenres = ['All', ...genres];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-semibold tracking-tight">Browse by Genre</h2>
        <p className="mt-2 text-muted-foreground">Explore our curated collection of worldwide cinema.</p>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {allGenres.map((genre) => (
          <Button
            key={genre}
            variant={selectedGenre === genre ? 'default' : 'secondary'}
            onClick={() => setSelectedGenre(genre)}
            className="transition-all duration-200"
            aria-pressed={selectedGenre === genre}
          >
            {genre}
          </Button>
        ))}
      </div>
      <div className="mt-8">
        <RecommendationDisplay movies={filteredMovies} loading={loading} recommendationCount={4} />
      </div>
    </div>
  );
}
