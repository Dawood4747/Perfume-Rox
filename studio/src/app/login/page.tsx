'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';
import { KeyRound } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

function LoginForm() {
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const callbackUrl = searchParams.get('callbackUrl') || '/admin';
      const res = await signIn('credentials', { email, password, redirect: false, callbackUrl });
      if (res?.error) {
        setError('Invalid email or password.');
      } else {
        router.push(callbackUrl);
      }
    } catch (err) {
      console.error(err);
      setError('A server error occurred. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center gap-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid w-full max-w-4xl gap-10 rounded-3xl border border-border/60 bg-card/80 p-6 shadow-md lg:grid-cols-[1.1fr_minmax(0,0.9fr)] lg:p-10">
          <div className="space-y-4 text-center lg:text-left">
            <span className="inline-flex items-center rounded-full border border-primary/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-primary/70">
              Admin Portal
            </span>
            <h1 className="font-headline text-3xl font-semibold text-primary sm:text-4xl">
              Welcome Back, Administrator
            </h1>
            <p className="text-sm text-foreground/70 sm:text-base">
              Sign in with your admin credentials to manage inventory, orders, and curated experiences.
            </p>
            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5 text-left">
              <h2 className="font-headline text-lg text-primary">Need a hint?</h2>
              <p className="mt-2 text-sm text-foreground/70">
                Use <span className="font-medium text-primary">admin@example.com</span> with password <span className="font-medium text-primary">password</span> to explore the dashboard.
              </p>
            </div>
          </div>

          <form onSubmit={handleSignIn} className="mx-auto w-full max-w-md">
            <Card className="border border-border/50 bg-background/80">
              <CardHeader className="space-y-2 text-center">
                <KeyRound className="mx-auto h-10 w-10 text-primary" />
                <CardTitle className="text-2xl font-headline text-primary">Admin Access</CardTitle>
                <CardDescription>Sign in to access the admin dashboard.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="admin@example.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                {error && (
                  <Alert variant="destructive">
                    <AlertTitle>Login Failed</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {isSubmitting ? 'Signing In...' : 'Sign In'}
                </Button>
              </CardContent>
            </Card>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function LoginPageContent() {
  return <LoginForm />;
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col items-center justify-center bg-background text-sm text-muted-foreground">
          <div>Loading...</div>
        </div>
      }
    >
      <LoginPageContent />
    </Suspense>
  );
}