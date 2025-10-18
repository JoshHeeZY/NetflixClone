# Netflix Clone

A full-featured Netflix clone built with React and Supabase, featuring user authentication, movie browsing, search functionality, and personalized movie lists.

## Features

- 🔐 **User Authentication** - Sign up, sign in, and sign out functionality
- 🎬 **Movie Browsing** - Browse movies organized by genre in horizontal scrolling rows
- 🔍 **Search** - Search movies by title, description, or genre
- ❤️ **My List** - Save and manage your favorite movies
- 🎥 **Video Playback** - Watch movies with a built-in video player
- 👨‍💼 **Admin Panel** - Add new movies with video URLs (admin users only)
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- 🎨 **Netflix-style UI** - Black and red aesthetic with smooth hover effects

## Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS
- **Backend**: Supabase (Edge Functions, Auth, Database)
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Styling**: Tailwind CSS v4.0

## Project Structure

```
├── components/           # React components
│   ├── ui/              # shadcn/ui components
│   ├── AdminPanel.tsx   # Admin movie management
│   ├── BrowsePage.tsx   # Main browse interface
│   ├── Hero.tsx         # Hero banner component
│   ├── LoginPage.tsx    # Login interface
│   ├── MovieCard.tsx    # Individual movie card
│   ├── MovieDetailsModal.tsx  # Movie details popup
│   ├── MovieRow.tsx     # Horizontal movie row
│   ├── Navbar.tsx       # Navigation bar
│   └── SignupPage.tsx   # Signup interface
├── supabase/
│   └── functions/
│       └── server/      # Supabase Edge Functions
│           ├── index.tsx      # API endpoints
│           └── kv_store.tsx   # Database utilities
├── styles/
│   └── globals.css      # Global styles and Tailwind config
├── utils/
│   └── supabase/
│       └── info.tsx     # Supabase configuration
└── App.tsx              # Main application entry point
```

## API Endpoints

### Authentication
- `POST /make-server-7ffb2ccd/signup` - Create new user account

### Movies
- `GET /make-server-7ffb2ccd/movies` - Get all movies
- `GET /make-server-7ffb2ccd/movies/:id` - Get single movie
- `GET /make-server-7ffb2ccd/search?q=query` - Search movies

### My List (Protected)
- `GET /make-server-7ffb2ccd/mylist` - Get user's saved movies
- `POST /make-server-7ffb2ccd/mylist/:id` - Add movie to list
- `DELETE /make-server-7ffb2ccd/mylist/:id` - Remove movie from list

### Admin (Protected)
- `GET /make-server-7ffb2ccd/admin/check` - Check admin status
- `POST /make-server-7ffb2ccd/admin/movies` - Add new movie (admin only)

## Admin Access

To access admin features:
1. Sign up with an email containing "admin" (e.g., `admin@netflix.com`, `admin@example.com`)
2. Click the "Add Movie" button in the navbar
3. Fill in movie details including video URL
4. Video URL should be a direct link to MP4 or WebM file

## Database Schema

The application uses Supabase's key-value store with the following keys:

- `movie_{id}` - Movie data
- `mylist_{userId}` - User's saved movie IDs

### Movie Object
```typescript
{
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
```

## Setup & Configuration

### Prerequisites
- Supabase project
- Node.js (for local development)

### Environment Variables
The following environment variables are automatically configured in Supabase:
- `SUPABASE_URL` - Your Supabase project URL
- `SUPABASE_ANON_KEY` - Public anonymous key
- `SUPABASE_SERVICE_ROLE_KEY` - Service role key (server-side only)
- `SUPABASE_DB_URL` - Database connection URL

### Deployment
This application is designed to run on Supabase Edge Functions. The backend automatically initializes with sample movies on first run.

## Sample Movies

The application comes pre-loaded with sample movies across genres:
- Action: Shadow Protocol
- Sci-Fi: Stellar Horizon
- Romance: Love at Sunset
- Thriller: The Darkest Hour
- Comedy: Laugh Out Loud
- Fantasy: Mystic Realms

## Features in Detail

### Authentication
- Email/password authentication via Supabase Auth
- Automatic email confirmation (for prototyping)
- Session management with JWT tokens

### Movie Management
- Horizontal scrolling rows organized by genre
- Hover effects with movie details preview
- Click to view full details in modal
- Play button to start video playback

### Video Playback
- Full-screen video player
- Support for MP4 and WebM formats
- Video controls (play, pause, volume, fullscreen)
- Fallback message when video URL not available

### Search
- Real-time search across title, description, and genre
- Search results displayed in grid layout

### My List
- Add/remove movies from personal list
- Persistent across sessions
- Visual indicator on movie cards

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

MIT

## Acknowledgments

Built with Figma Make - AI-powered web application builder.
