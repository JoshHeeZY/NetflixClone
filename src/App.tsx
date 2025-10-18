import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { LoginPage } from "./components/LoginPage";
import { SignupPage } from "./components/SignupPage";
import { BrowsePage } from "./components/BrowsePage";
import { projectId, publicAnonKey } from "./utils/supabase/info";

export default function App() {
  const [view, setView] = useState<"login" | "signup" | "browse">("login");
  const [user, setUser] = useState<any>(null);
  const [accessToken, setAccessToken] = useState<string>("");
  const [error, setError] = useState<string>("");

  const supabase = createClient(
    `https://${projectId}.supabase.co`,
    publicAnonKey
  );

  const baseUrl = `https://${projectId}.supabase.co/functions/v1/make-server-7ffb2ccd`;

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const { data, error } = await supabase.auth.getSession();
      if (data?.session) {
        setUser(data.session.user);
        setAccessToken(data.session.access_token);
        setView("browse");
      }
    } catch (err) {
      console.error("Error checking session:", err);
    }
  };

  const handleLogin = async (email: string, password: string) => {
    try {
      setError("");
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError(error.message);
        console.error("Login error:", error);
        return;
      }

      if (data?.session) {
        setUser(data.session.user);
        setAccessToken(data.session.access_token);
        setView("browse");
      }
    } catch (err: any) {
      setError(err.message || "An error occurred during login");
      console.error("Unexpected login error:", err);
    }
  };

  const handleSignup = async (email: string, password: string, name: string) => {
    try {
      setError("");
      const response = await fetch(`${baseUrl}/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ email, password, name }),
      });

      const data = await response.json();

      if (!response.ok || data.error) {
        setError(data.error || "Signup failed");
        console.error("Signup error:", data.error);
        return;
      }

      // After successful signup, log the user in
      await handleLogin(email, password);
    } catch (err: any) {
      setError(err.message || "An error occurred during signup");
      console.error("Unexpected signup error:", err);
    }
  };

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
      setUser(null);
      setAccessToken("");
      setView("login");
    } catch (err) {
      console.error("Error signing out:", err);
    }
  };

  if (view === "browse" && user && accessToken) {
    return (
      <BrowsePage
        user={user}
        accessToken={accessToken}
        onSignOut={handleSignOut}
      />
    );
  }

  if (view === "signup") {
    return (
      <SignupPage
        onSignup={handleSignup}
        onSwitchToLogin={() => {
          setError("");
          setView("login");
        }}
        error={error}
      />
    );
  }

  return (
    <LoginPage
      onLogin={handleLogin}
      onSwitchToSignup={() => {
        setError("");
        setView("signup");
      }}
      error={error}
    />
  );
}
