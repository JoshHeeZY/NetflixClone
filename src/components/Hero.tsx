import { Play, Info } from "lucide-react";

interface HeroProps {
  movie: {
    id: string;
    title: string;
    description: string;
    thumbnail: string;
  };
  onPlayClick: () => void;
  onInfoClick: () => void;
}

export function Hero({ movie, onPlayClick, onInfoClick }: HeroProps) {
  return (
    <div className="relative h-[80vh] md:h-[90vh]">
      <div className="absolute inset-0">
        <img
          src={movie.thumbnail}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      </div>

      <div className="relative h-full flex items-center px-4 md:px-12">
        <div className="max-w-2xl space-y-4 md:space-y-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl text-white">
            {movie.title}
          </h1>
          <p className="text-base md:text-lg text-white/90 line-clamp-3">
            {movie.description}
          </p>

          <div className="flex gap-3">
            <button
              onClick={onPlayClick}
              className="flex items-center gap-2 bg-white text-black px-6 md:px-8 py-2 md:py-3 rounded hover:bg-white/80 transition"
            >
              <Play className="w-5 h-5 md:w-6 md:h-6 fill-current" />
              <span className="text-base md:text-lg">Play</span>
            </button>
            <button
              onClick={onInfoClick}
              className="flex items-center gap-2 bg-white/30 text-white px-6 md:px-8 py-2 md:py-3 rounded hover:bg-white/20 transition"
            >
              <Info className="w-5 h-5 md:w-6 md:h-6" />
              <span className="text-base md:text-lg">More Info</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
