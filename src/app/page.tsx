import { CineSageLogo } from '@/components/icons';
import { RecommendationTabs } from '@/components/recommendation-tabs';

export default function Home() {
  return (
    <main className="flex flex-col items-center p-4 sm:p-8 md:p-12 flex-1 w-full">
      <header className="w-full max-w-5xl text-center mb-12">
        <div className="flex justify-center items-center gap-4 mb-4">
          <CineSageLogo className="w-16 h-16 text-primary" />
          <h1 className="text-5xl md:text-7xl font-dotmatrix font-bold text-primary">
            <span className="tracking-normal">CINE</span> <span className="tracking-widest">SAGE</span>
          </h1>
        </div>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Discover your next favorite film. AI-powered recommendations tailored to your mood, desired story, or favorite genre.
        </p>
      </header>

      <div className="w-full max-w-5xl">
        <RecommendationTabs />
      </div>

      <footer className="w-full max-w-5xl text-center mt-16 text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} CINE SAGE. All rights reserved.</p>
        <p className="mt-1">Powered by AI, crafted for movie lovers.</p>
      </footer>
    </main>
  );
}
