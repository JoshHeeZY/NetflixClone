import { useState } from "react";
import { Search, Bell, ChevronDown, Plus } from "lucide-react";

interface NavbarProps {
  onSearch: (query: string) => void;
  onSignOut: () => void;
  userName?: string;
  isAdmin?: boolean;
  onAdminClick?: () => void;
}

export function Navbar({ onSearch, onSignOut, userName, isAdmin, onAdminClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Handle scroll effect
  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => {
      setIsScrolled(window.scrollY > 0);
    });
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-black" : "bg-gradient-to-b from-black to-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-4 md:px-12 py-4">
        <div className="flex items-center gap-8">
          <h1 className="text-red-600 text-2xl md:text-3xl cursor-pointer">
            NETFLIX
          </h1>
          <div className="hidden md:flex items-center gap-6">
            <a href="#" className="text-white/90 hover:text-white transition">
              Home
            </a>
            <a href="#" className="text-white/90 hover:text-white transition">
              TV Shows
            </a>
            <a href="#" className="text-white/90 hover:text-white transition">
              Movies
            </a>
            <a href="#" className="text-white/90 hover:text-white transition">
              New & Popular
            </a>
            <a href="#" className="text-white/90 hover:text-white transition">
              My List
            </a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {isAdmin && (
            <button
              onClick={onAdminClick}
              className="flex items-center gap-2 bg-red-600 text-white px-4 py-1.5 rounded hover:bg-red-700 transition text-sm"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden md:inline">Add Movie</span>
            </button>
          )}

          <form onSubmit={handleSearch} className="relative">
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-white"
            >
              <Search className="w-5 h-5" />
            </button>
            {searchOpen && (
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Titles, people, genres"
                className="absolute right-0 top-0 w-60 bg-black/90 border border-white/30 text-white px-4 py-1 pl-10 outline-none"
                autoFocus
              />
            )}
          </form>

          <button className="text-white hidden md:block">
            <Bell className="w-5 h-5" />
          </button>

          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2"
            >
              <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center text-white">
                {userName?.charAt(0).toUpperCase() || "U"}
              </div>
              <ChevronDown className="w-4 h-4 text-white hidden md:block" />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 top-12 bg-black/95 border border-white/20 rounded py-2 w-48">
                <button
                  onClick={onSignOut}
                  className="w-full text-left px-4 py-2 text-white hover:bg-white/10"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
