import { useState } from "react";
import { Play, Plus, Check, ChevronDown } from "lucide-react";

interface Movie {
  id: string;
  title: string;
  description: string;
  genre: string;
  year: number;
  rating: string;
  thumbnail: string;
}

interface MovieCardProps {
  movie: Movie;
  onPlayClick: (movie: Movie) => void;
  onInfoClick: (movie: Movie) => void;
  onAddToList: (movieId: string) => void;
  onRemoveFromList: (movieId: string) => void;
  isInList: boolean;
}

export function MovieCard({
  movie,
  onPlayClick,
  onInfoClick,
  onAddToList,
  onRemoveFromList,
  isInList,
}: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleListToggle = () => {
    if (isInList) {
      onRemoveFromList(movie.id);
    } else {
      onAddToList(movie.id);
    }
  };

  return (
    <div
      className="relative group cursor-pointer transition-transform duration-300 hover:scale-110 hover:z-10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-video overflow-hidden rounded">
        <img
          src={movie.thumbnail}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        {isHovered && (
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        )}
      </div>

      {isHovered && (
        <div className="absolute top-full left-0 right-0 bg-zinc-900 p-4 rounded-b space-y-2 shadow-xl">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onPlayClick(movie)}
              className="bg-white text-black rounded-full p-2 hover:bg-white/80 transition"
            >
              <Play className="w-4 h-4 fill-current" />
            </button>
            <button
              onClick={handleListToggle}
              className="bg-zinc-800 text-white rounded-full p-2 hover:bg-zinc-700 transition border border-white/30"
            >
              {isInList ? (
                <Check className="w-4 h-4" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
            </button>
            <button
              onClick={() => onInfoClick(movie)}
              className="bg-zinc-800 text-white rounded-full p-2 hover:bg-zinc-700 transition border border-white/30 ml-auto"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-green-500">{movie.rating}</span>
              <span className="text-white/70">{movie.year}</span>
            </div>
            <p className="text-white/70 text-xs line-clamp-2">
              {movie.description}
            </p>
            <p className="text-white text-xs">{movie.genre}</p>
          </div>
        </div>
      )}
    </div>
  );
}
