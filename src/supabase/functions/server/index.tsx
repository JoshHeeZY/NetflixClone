import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "jsr:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

// Health check endpoint
app.get("/make-server-7ffb2ccd/health", (c) => {
  return c.json({ status: "ok" });
});

// Initialize sample movies data
const initializeMovies = async () => {
  const existingMovies = await kv.getByPrefix("movie_");
  if (existingMovies.length === 0) {
    const movies = [
      {
        id: "1",
        title: "Shadow Protocol",
        description: "A skilled operative must prevent a global catastrophe in this pulse-pounding action thriller.",
        genre: "Action",
        year: 2024,
        rating: "PG-13",
        thumbnail: "https://images.unsplash.com/photo-1739891251370-05b62a54697b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3Rpb24lMjBtb3ZpZSUyMHBvc3RlcnxlbnwxfHx8fDE3NjA2NTYzMzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
        featured: true,
      },
      {
        id: "2",
        title: "Stellar Horizon",
        description: "Humanity's last hope lies in a distant galaxy in this epic sci-fi adventure.",
        genre: "Sci-Fi",
        year: 2024,
        rating: "PG-13",
        thumbnail: "https://images.unsplash.com/photo-1644772715611-0d1f77c10e36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2ktZmklMjBmdXR1cmlzdGljfGVufDF8fHx8MTc2MDc1MzQ5NXww&ixlib=rb-4.1.0&q=80&w=1080",
        featured: false,
      },
      {
        id: "3",
        title: "Love at Sunset",
        description: "Two strangers meet by chance and discover that love can happen when you least expect it.",
        genre: "Romance",
        year: 2024,
        rating: "PG",
        thumbnail: "https://images.unsplash.com/photo-1609561026486-f5d4a3c4c660?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGNvdXBsZSUyMHN1bnNldHxlbnwxfHx8fDE3NjA2OTEwNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
        featured: false,
      },
      {
        id: "4",
        title: "The Darkest Hour",
        description: "A detective must unravel a web of lies before time runs out in this gripping thriller.",
        genre: "Thriller",
        year: 2023,
        rating: "R",
        thumbnail: "https://images.unsplash.com/photo-1563905463861-7d77975b3a44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwdGhyaWxsZXJ8ZW58MXx8fHwxNzYwNzYwMzY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
        featured: false,
      },
      {
        id: "5",
        title: "Laugh Out Loud",
        description: "A hilarious comedy about friendship, mishaps, and finding joy in unexpected places.",
        genre: "Comedy",
        year: 2024,
        rating: "PG-13",
        thumbnail: "https://images.unsplash.com/photo-1758525862263-af89b090fb56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21lZHklMjBmcmllbmRzJTIwbGF1Z2hpbmd8ZW58MXx8fHwxNzYwNzYwMzcwfDA&ixlib=rb-4.1.0&q=80&w=1080",
        featured: false,
      },
      {
        id: "6",
        title: "Mystic Realms",
        description: "Enter a world of magic and wonder in this enchanting fantasy epic.",
        genre: "Fantasy",
        year: 2024,
        rating: "PG-13",
        thumbnail: "https://images.unsplash.com/photo-1686474057987-9b32824344f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwbWFnaWNhbHxlbnwxfHx8fDE3NjA3MDk3OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
        featured: false,
      },
    ];

    for (const movie of movies) {
      await kv.set(`movie_${movie.id}`, JSON.stringify(movie));
    }
    console.log("Initialized sample movies");
  }
};

// Initialize movies on startup
initializeMovies();

// Sign up endpoint
app.post("/make-server-7ffb2ccd/signup", async (c) => {
  try {
    const { email, password, name } = await c.req.json();

    if (!email || !password) {
      return c.json({ error: "Email and password are required" }, 400);
    }

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name: name || "" },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true,
    });

    if (error) {
      console.log(`Error during signup: ${error.message}`);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ success: true, user: data.user });
  } catch (error) {
    console.log(`Unexpected error during signup: ${error}`);
    return c.json({ error: "An unexpected error occurred during signup" }, 500);
  }
});

// Get all movies
app.get("/make-server-7ffb2ccd/movies", async (c) => {
  try {
    const movieKeys = await kv.getByPrefix("movie_");
    const movies = movieKeys.map((movie) => JSON.parse(movie));
    return c.json({ movies });
  } catch (error) {
    console.log(`Error fetching movies: ${error}`);
    return c.json({ error: "Failed to fetch movies" }, 500);
  }
});

// Get single movie
app.get("/make-server-7ffb2ccd/movies/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const movie = await kv.get(`movie_${id}`);
    
    if (!movie) {
      return c.json({ error: "Movie not found" }, 404);
    }

    return c.json({ movie: JSON.parse(movie) });
  } catch (error) {
    console.log(`Error fetching movie: ${error}`);
    return c.json({ error: "Failed to fetch movie" }, 500);
  }
});

// Search movies
app.get("/make-server-7ffb2ccd/search", async (c) => {
  try {
    const query = c.req.query("q")?.toLowerCase() || "";
    const movieKeys = await kv.getByPrefix("movie_");
    const movies = movieKeys
      .map((movie) => JSON.parse(movie))
      .filter((movie) => 
        movie.title.toLowerCase().includes(query) ||
        movie.description.toLowerCase().includes(query) ||
        movie.genre.toLowerCase().includes(query)
      );
    
    return c.json({ movies });
  } catch (error) {
    console.log(`Error searching movies: ${error}`);
    return c.json({ error: "Failed to search movies" }, 500);
  }
});

// Get user's list
app.get("/make-server-7ffb2ccd/mylist", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user || error) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const myListData = await kv.get(`mylist_${user.id}`);
    const myList = myListData ? JSON.parse(myListData) : [];
    
    // Get full movie details for each ID in myList
    const movies = [];
    for (const movieId of myList) {
      const movieData = await kv.get(`movie_${movieId}`);
      if (movieData) {
        movies.push(JSON.parse(movieData));
      }
    }

    return c.json({ movies });
  } catch (error) {
    console.log(`Error fetching my list: ${error}`);
    return c.json({ error: "Failed to fetch my list" }, 500);
  }
});

// Add to my list
app.post("/make-server-7ffb2ccd/mylist", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user || error) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const { movieId } = await c.req.json();
    
    const myListData = await kv.get(`mylist_${user.id}`);
    const myList = myListData ? JSON.parse(myListData) : [];
    
    if (!myList.includes(movieId)) {
      myList.push(movieId);
      await kv.set(`mylist_${user.id}`, JSON.stringify(myList));
    }

    return c.json({ success: true });
  } catch (error) {
    console.log(`Error adding to my list: ${error}`);
    return c.json({ error: "Failed to add to my list" }, 500);
  }
});

// Remove from my list
app.delete("/make-server-7ffb2ccd/mylist/:id", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user || error) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const movieId = c.req.param("id");
    
    const myListData = await kv.get(`mylist_${user.id}`);
    const myList = myListData ? JSON.parse(myListData) : [];
    
    const updatedList = myList.filter((id: string) => id !== movieId);
    await kv.set(`mylist_${user.id}`, JSON.stringify(updatedList));

    return c.json({ success: true });
  } catch (error) {
    console.log(`Error removing from my list: ${error}`);
    return c.json({ error: "Failed to remove from my list" }, 500);
  }
});

// Helper function to check if user is admin
const isAdmin = (user: any): boolean => {
  // Admin check: user email contains "admin" or specific admin emails
  const adminEmails = ["admin@netflix.com", "admin@example.com"];
  return adminEmails.includes(user.email) || user.email.includes("admin");
};

// Add new movie (admin only)
app.post("/make-server-7ffb2ccd/admin/movies", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user || error) {
      return c.json({ error: "Unauthorized - Authentication required" }, 401);
    }

    if (!isAdmin(user)) {
      return c.json({ error: "Forbidden - Admin access required" }, 403);
    }

    const { title, description, genre, year, rating, thumbnail, videoUrl, featured } = await c.req.json();

    if (!title || !description || !genre || !year || !rating || !thumbnail) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    // Generate new movie ID
    const movieKeys = await kv.getByPrefix("movie_");
    const movieIds = movieKeys.map((movie: string) => {
      const parsed = JSON.parse(movie);
      return parseInt(parsed.id);
    }).filter((id: number) => !isNaN(id));
    const newId = movieIds.length > 0 ? Math.max(...movieIds) + 1 : 1;

    const newMovie = {
      id: newId.toString(),
      title,
      description,
      genre,
      year: parseInt(year),
      rating,
      thumbnail,
      videoUrl: videoUrl || "",
      featured: featured || false,
    };

    await kv.set(`movie_${newId}`, JSON.stringify(newMovie));
    console.log(`Admin ${user.email} added new movie: ${title}`);

    return c.json({ success: true, movie: newMovie });
  } catch (error) {
    console.log(`Error adding movie: ${error}`);
    return c.json({ error: "Failed to add movie" }, 500);
  }
});

// Check if user is admin
app.get("/make-server-7ffb2ccd/admin/check", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user || error) {
      return c.json({ isAdmin: false });
    }

    return c.json({ isAdmin: isAdmin(user) });
  } catch (error) {
    console.log(`Error checking admin status: ${error}`);
    return c.json({ isAdmin: false });
  }
});

Deno.serve(app.fetch);
