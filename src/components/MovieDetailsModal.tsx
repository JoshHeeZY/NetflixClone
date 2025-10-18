import { X, Play, Plus, Check } from "lucide-react";

interface Movie {
  id: string;
  title: string;
  description: string;
  genre: string;
  year: number;
  rating: string;
  thumbnail: string;
}

interface MovieDetailsModalProps {
  movie: Movie | null;
  isOpen: boolean;
  onClose: () => void;
  onPlayClick: () => void;
  onAddToList: (movieId: string) => void;
  onRemoveFromList: (movieId: string) => void;
  isInList: boolean;
}

export function MovieDetailsModal({
  movie,
  isOpen,
  onClose,
  onPlayClick,
  onAddToList,
  onRemoveFromList,
  isInList,
}: MovieDetailsModalProps) {
  if (!isOpen || !movie) return null;

  const handleListToggle = () => {
    if (isInList) {
      onRemoveFromList(movie.id);
    } else {
      onAddToList(movie.id);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
      onClick={onClose}
    >
      <div
        className="relative bg-zinc-900 rounded-lg max-w-4xl w-full mx-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-zinc-900 rounded-full p-2 hover:bg-zinc-800 transition"
        >
          <X className="w-6 h-6 text-white" />
        </button>

        <div className="relative aspect-video">
          <img
            src={movie.thumbnail}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent" />

          <div className="absolute bottom-8 left-8 right-8 space-y-4">
            <h2 className="text-white text-3xl md:text-4xl">{movie.title}</h2>
            <div className="flex gap-3">
              <button
                onClick={onPlayClick}
                className="flex items-center gap-2 bg-white text-black px-6 py-2 rounded hover:bg-white/80 transition"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Play</span>
              </button>
              <button
                onClick={handleListToggle}
                className="bg-zinc-800 text-white rounded-full p-2 hover:bg-zinc-700 transition border border-white/30"
              >
                {isInList ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <Plus className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="p-8 space-y-4">
          <div className="flex items-center gap-4 text-white/70">
            <span className="text-green-500">{movie.rating}</span>
            <span>{movie.year}</span>
            <span>{movie.genre}</span>
          </div>

          <p className="text-white/90">{movie.description}</p>
        </div>
      </div>
    </div>
  );
}
