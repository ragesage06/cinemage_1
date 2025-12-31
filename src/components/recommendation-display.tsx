import type { Movie } from '@/types';
import { MovieCard, MovieCardSkeleton } from './movie-card';
import { Frown } from 'lucide-react';

interface RecommendationDisplayProps {
  movies: Movie[];
  loading: boolean;
  recommendationCount?: number;
}

export function RecommendationDisplay({ movies, loading, recommendationCount = 6 }: RecommendationDisplayProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: recommendationCount }).map((_, index) => (
          <MovieCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-16 px-4 rounded-lg border-2 border-dashed border-muted">
        <Frown className="w-16 h-16 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold text-foreground">No Movies Found</h3>
        <p className="text-muted-foreground mt-2">
          We couldn't find any recommendations. Please try a different selection.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in-50 duration-500">
      {movies.map((movie, index) => (
        <MovieCard key={`${movie.title}-${index}`} movie={movie} />
      ))}
    </div>
  );
}
