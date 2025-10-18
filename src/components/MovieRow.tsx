import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MovieCard } from "./MovieCard";

interface Movie {
  id: string;
  title: string;
  description: string;
  genre: string;
  year: number;
  rating: string;
  thumbnail: string;
}

interface MovieRowProps {
  title: string;
  movies: Movie[];
  onPlayClick: (movie: Movie) => void;
  onInfoClick: (movie: Movie) => void;
  onAddToList: (movieId: string) => void;
  onRemoveFromList: (movieId: string) => void;
  myList: string[];
}

export function MovieRow({
  title,
  movies,
  onPlayClick,
  onInfoClick,
  onAddToList,
  onRemoveFromList,
  myList,
}: MovieRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (rowRef.current) {
      const scrollAmount = direction === "left" ? -800 : 800;
      rowRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  if (movies.length === 0) return null;

  return (
    <div className="relative group px-4 md:px-12 mb-8">
      <h2 className="text-white text-xl md:text-2xl mb-4">{title}</h2>

      <div className="relative">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-0 bottom-0 z-10 bg-black/50 text-white p-2 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div
          ref={rowRef}
          className="flex gap-2 overflow-x-scroll scrollbar-hide scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {movies.map((movie) => (
            <div key={movie.id} className="flex-none w-48 md:w-64">
              <MovieCard
                movie={movie}
                onPlayClick={onPlayClick}
                onInfoClick={onInfoClick}
                onAddToList={onAddToList}
                onRemoveFromList={onRemoveFromList}
                isInList={myList.includes(movie.id)}
              />
            </div>
          ))}
        </div>

        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-0 bottom-0 z-10 bg-black/50 text-white p-2 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
