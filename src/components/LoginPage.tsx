import { useState } from "react";

interface LoginPageProps {
  onLogin: (email: string, password: string) => Promise<void>;
  onSwitchToSignup: () => void;
  error?: string;
}

export function LoginPage({ onLogin, onSwitchToSignup, error }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await onLogin(email, password);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black z-10" />
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "url('https://assets.nflxext.com/ffe/siteui/vlv3/fc164b4b-f085-44ee-bb7f-ec7df8539eff/d23a1608-7d90-4da1-93d6-bae2fe60a69b/US-en-20230814-popsignuptwoweeks-perspective_alpha_website_large.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative z-20">
        <div className="px-4 md:px-12 py-4">
          <h1 className="text-red-600 text-2xl md:text-3xl">NETFLIX</h1>
        </div>

        <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
          <div className="bg-black/75 p-8 md:p-16 rounded max-w-md w-full mx-4">
            <h2 className="text-white text-3xl mb-8">Sign In</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-600/80 text-white p-3 rounded text-sm">
                  {error}
                </div>
              )}

              <input
                type="email"
                placeholder="Email or phone number"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-zinc-800 text-white px-4 py-3 rounded border border-zinc-700 focus:border-white focus:outline-none"
                required
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-zinc-800 text-white px-4 py-3 rounded border border-zinc-700 focus:border-white focus:outline-none"
                required
              />

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-red-600 text-white py-3 rounded hover:bg-red-700 transition disabled:opacity-50"
              >
                {isLoading ? "Signing In..." : "Sign In"}
              </button>

              <div className="text-white/70 text-sm">
                New to Netflix?{" "}
                <button
                  type="button"
                  onClick={onSwitchToSignup}
                  className="text-white hover:underline"
                >
                  Sign up now
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
