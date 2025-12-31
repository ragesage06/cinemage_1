import Image from 'next/image';
import type { Movie } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from './ui/skeleton';

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden h-full transform transition-all duration-300 hover:scale-105 hover:shadow-primary/20 hover:shadow-2xl">
      <CardHeader className="p-0">
        <div className="aspect-[2/3] w-full relative">
          <Image
            src={movie.imageUrl}
            alt={`Poster for ${movie.title}`}
            fill
            className="object-cover"
            data-ai-hint={movie.imageHint}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow flex flex-col">
        <CardTitle className="text-lg font-bold font-headline text-primary mb-2 leading-tight">
          {movie.title}
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground flex-grow">
          {movie.synopsis}
        </CardDescription>
      </CardContent>
    </Card>
  );
}

export function MovieCardSkeleton() {
  return (
    <Card className="flex flex-col overflow-hidden">
      <Skeleton className="aspect-[2/3] w-full" />
      <CardContent className="p-4">
        <Skeleton className="h-6 w-3/4 mb-3" />
        <Skeleton className="h-4 w-full mb-1" />
        <Skeleton className="h-4 w-full mb-1" />
        <Skeleton className="h-4 w-5/6" />
      </CardContent>
    </Card>
  );
}
