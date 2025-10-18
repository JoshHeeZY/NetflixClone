import { useState, useEffect } from "react";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { MovieRow } from "./MovieRow";
import { MovieDetailsModal } from "./MovieDetailsModal";
import { AdminPanel } from "./AdminPanel";
import { projectId, publicAnonKey } from "../utils/supabase/info";

interface Movie {
  id: string;
  title: string;
  description: string;
  genre: string;
  year: number;
  rating: string;
  thumbnail: string;
  videoUrl?: string;
  featured?: boolean;
}

interface BrowsePageProps {
  user: any;
  accessToken: string;
  onSignOut: () => void;
}

export function BrowsePage({ user, accessToken, onSignOut }: BrowsePageProps) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [myList, setMyList] = useState<string[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [playingMovie, setPlayingMovie] = useState<Movie | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);

  const baseUrl = `https://${projectId}.supabase.co/functions/v1/make-server-7ffb2ccd`;

  useEffect(() => {
    fetchMovies();
    fetchMyList();
    checkAdminStatus();
  }, []);

  const fetchMovies = async () => {
    try {
      const endpoint = searchQuery
        ? `${baseUrl}/search?q=${encodeURIComponent(searchQuery)}`
        : `${baseUrl}/movies`;

      const response = await fetch(endpoint, {
        headers: {
          Authorization: `Bearer ${publicAnonKey}`,
        },
      });
      const data = await response.json();
      if (data.movies) {
        setMovies(data.movies);
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  const fetchMyList = async () => {
    try {
      const response = await fetch(`${baseUrl}/mylist`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      const data = await response.json();
      if (data.movies) {
        setMyList(data.movies.map((m: Movie) => m.id));
      }
    } catch (error) {
      console.error("Error fetching my list:", error);
    }
  };

  const checkAdminStatus = async () => {
    try {
      const response = await fetch(`${baseUrl}/admin/check`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      const data = await response.json();
      setIsAdmin(data.isAdmin || false);
    } catch (error) {
      console.error("Error checking admin status:", error);
    }
  };

  const handleAddMovie = async (movieData: {
    title: string;
    description: string;
    genre: string;
    year: string;
    rating: string;
    thumbnail: string;
    videoUrl: string;
    featured: boolean;
  }) => {
    try {
      const response = await fetch(`${baseUrl}/admin/movies`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(movieData),
      });

      const data = await response.json();

      if (!response.ok || data.error) {
        throw new Error(data.error || "Failed to add movie");
      }

      // Refresh movies list
      await fetchMovies();
    } catch (error: any) {
      console.error("Error adding movie:", error);
      throw error;
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setTimeout(() => fetchMovies(), 100);
  };

  const handleAddToList = async (movieId: string) => {
    try {
      const response = await fetch(`${baseUrl}/mylist`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ movieId }),
      });

      if (response.ok) {
        setMyList([...myList, movieId]);
      }
    } catch (error) {
      console.error("Error adding to list:", error);
    }
  };

  const handleRemoveFromList = async (movieId: string) => {
    try {
      const response = await fetch(`${baseUrl}/mylist/${movieId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (response.ok) {
        setMyList(myList.filter((id) => id !== movieId));
      }
    } catch (error) {
      console.error("Error removing from list:", error);
    }
  };

  const handlePlayClick = (movie: Movie) => {
    setPlayingMovie(movie);
    setIsPlaying(true);
    setIsModalOpen(false);
  };

  const handleInfoClick = (movie: Movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const featuredMovie = movies.find((m) => m.featured) || movies[0];

  const genres = ["Action", "Sci-Fi", "Romance", "Thriller", "Comedy", "Fantasy"];
  const moviesByGenre = genres.map((genre) => ({
    genre,
    movies: movies.filter((m) => m.genre === genre),
  }));

  const myListMovies = movies.filter((m) => myList.includes(m.id));

  if (isPlaying && playingMovie) {
    return (
      <div className="fixed inset-0 bg-black z-50">
        <button
          onClick={() => {
            setIsPlaying(false);
            setPlayingMovie(null);
          }}
          className="absolute top-8 left-8 bg-white/20 text-white px-6 py-3 rounded hover:bg-white/30 transition z-10"
        >
          ← Back to Browse
        </button>
        
        <div className="h-full flex items-center justify-center p-4">
          {playingMovie.videoUrl ? (
            <div className="w-full max-w-6xl">
              <video
                controls
                autoPlay
                className="w-full rounded-lg"
                poster={playingMovie.thumbnail}
              >
                <source src={playingMovie.videoUrl} type="video/mp4" />
                <source src={playingMovie.videoUrl} type="video/webm" />
                Your browser does not support the video tag.
              </video>
              <div className="text-white mt-6">
                <h1 className="text-3xl mb-2">{playingMovie.title}</h1>
                <p className="text-white/70">{playingMovie.description}</p>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <div className="text-white text-2xl mb-4">Now Playing</div>
              <div className="text-white text-4xl mb-8">{playingMovie.title}</div>
              <div className="text-white/70 max-w-md">
                No video URL available for this movie. Add a video URL through the admin panel to enable playback.
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen">
      <Navbar
        onSearch={handleSearch}
        onSignOut={onSignOut}
        userName={user?.user_metadata?.name}
        isAdmin={isAdmin}
        onAdminClick={() => setIsAdminPanelOpen(true)}
      />

      {featuredMovie && !searchQuery && (
        <Hero
          movie={featuredMovie}
          onPlayClick={() => handlePlayClick(featuredMovie)}
          onInfoClick={() => handleInfoClick(featuredMovie)}
        />
      )}

      <div className={!searchQuery ? "relative -mt-32 z-20" : "pt-24"}>
        {searchQuery ? (
          <div className="px-4 md:px-12 mb-8">
            <h2 className="text-white text-2xl mb-4">
              Search Results for "{searchQuery}"
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
              {movies.map((movie) => (
                <div
                  key={movie.id}
                  className="cursor-pointer"
                  onClick={() => handleInfoClick(movie)}
                >
                  <img
                    src={movie.thumbnail}
                    alt={movie.title}
                    className="w-full aspect-video object-cover rounded hover:scale-105 transition"
                  />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            {myListMovies.length > 0 && (
              <MovieRow
                title="My List"
                movies={myListMovies}
                onPlayClick={handlePlayClick}
                onInfoClick={handleInfoClick}
                onAddToList={handleAddToList}
                onRemoveFromList={handleRemoveFromList}
                myList={myList}
              />
            )}

            {moviesByGenre.map(({ genre, movies: genreMovies }) => (
              <MovieRow
                key={genre}
                title={genre}
                movies={genreMovies}
                onPlayClick={handlePlayClick}
                onInfoClick={handleInfoClick}
                onAddToList={handleAddToList}
                onRemoveFromList={handleRemoveFromList}
                myList={myList}
              />
            ))}
          </>
        )}
      </div>

      <MovieDetailsModal
        movie={selectedMovie}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onPlayClick={() => selectedMovie && handlePlayClick(selectedMovie)}
        onAddToList={handleAddToList}
        onRemoveFromList={handleRemoveFromList}
        isInList={selectedMovie ? myList.includes(selectedMovie.id) : false}
      />

      <AdminPanel
        isOpen={isAdminPanelOpen}
        onClose={() => setIsAdminPanelOpen(false)}
        onAddMovie={handleAddMovie}
      />
    </div>
  );
}
