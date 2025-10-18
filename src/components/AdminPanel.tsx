import { useState } from "react";
import { X, Upload } from "lucide-react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onAddMovie: (movie: {
    title: string;
    description: string;
    genre: string;
    year: string;
    rating: string;
    thumbnail: string;
    videoUrl: string;
    featured: boolean;
  }) => Promise<void>;
}

export function AdminPanel({ isOpen, onClose, onAddMovie }: AdminPanelProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const [rating, setRating] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [featured, setFeatured] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await onAddMovie({
        title,
        description,
        genre,
        year,
        rating,
        thumbnail,
        videoUrl,
        featured,
      });

      // Reset form
      setTitle("");
      setDescription("");
      setGenre("");
      setYear("");
      setRating("");
      setThumbnail("");
      setVideoUrl("");
      setFeatured(false);
      onClose();
    } catch (err: any) {
      setError(err.message || "Failed to add movie");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div className="relative bg-zinc-900 rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-zinc-900 border-b border-white/10 p-6 flex items-center justify-between">
          <h2 className="text-white text-2xl">Add New Movie</h2>
          <button
            onClick={onClose}
            className="bg-zinc-800 rounded-full p-2 hover:bg-zinc-700 transition"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="bg-red-600/80 text-white p-3 rounded">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="title" className="text-white">
              Title *
            </Label>
            <Input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-zinc-800 text-white border-zinc-700"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-white">
              Description *
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-zinc-800 text-white border-zinc-700 min-h-24"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="genre" className="text-white">
                Genre *
              </Label>
              <Select value={genre} onValueChange={setGenre} required>
                <SelectTrigger className="bg-zinc-800 text-white border-zinc-700">
                  <SelectValue placeholder="Select genre" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Action">Action</SelectItem>
                  <SelectItem value="Sci-Fi">Sci-Fi</SelectItem>
                  <SelectItem value="Romance">Romance</SelectItem>
                  <SelectItem value="Thriller">Thriller</SelectItem>
                  <SelectItem value="Comedy">Comedy</SelectItem>
                  <SelectItem value="Fantasy">Fantasy</SelectItem>
                  <SelectItem value="Drama">Drama</SelectItem>
                  <SelectItem value="Horror">Horror</SelectItem>
                  <SelectItem value="Documentary">Documentary</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="year" className="text-white">
                Year *
              </Label>
              <Input
                id="year"
                type="number"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="bg-zinc-800 text-white border-zinc-700"
                min="1900"
                max="2099"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="rating" className="text-white">
              Rating *
            </Label>
            <Select value={rating} onValueChange={setRating} required>
              <SelectTrigger className="bg-zinc-800 text-white border-zinc-700">
                <SelectValue placeholder="Select rating" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="G">G</SelectItem>
                <SelectItem value="PG">PG</SelectItem>
                <SelectItem value="PG-13">PG-13</SelectItem>
                <SelectItem value="R">R</SelectItem>
                <SelectItem value="NC-17">NC-17</SelectItem>
                <SelectItem value="TV-MA">TV-MA</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="thumbnail" className="text-white">
              Thumbnail URL *
            </Label>
            <Input
              id="thumbnail"
              type="url"
              value={thumbnail}
              onChange={(e) => setThumbnail(e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="bg-zinc-800 text-white border-zinc-700"
              required
            />
            {thumbnail && (
              <img
                src={thumbnail}
                alt="Preview"
                className="w-full max-w-sm aspect-video object-cover rounded mt-2"
              />
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="videoUrl" className="text-white">
              Video URL
            </Label>
            <Input
              id="videoUrl"
              type="url"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://example.com/video.mp4"
              className="bg-zinc-800 text-white border-zinc-700"
            />
            <p className="text-white/50 text-sm">
              Optional: Direct link to video file (MP4, WebM, etc.)
            </p>
          </div>

          <div className="flex items-center gap-2">
            <input
              id="featured"
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="w-4 h-4"
            />
            <Label htmlFor="featured" className="text-white cursor-pointer">
              Feature this movie on homepage
            </Label>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white"
            >
              {isLoading ? "Adding..." : "Add Movie"}
            </Button>
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white border-zinc-700"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
