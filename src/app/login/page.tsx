'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAppDispatch } from '@/lib/hooks';
import { login } from '@/lib/features/auth/authSlice';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const email = formData.get('email') as string;

    // Simulate login
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 1000)),
      {
        loading: 'Authenticating...',
        success: () => {
          dispatch(login({ email, name: email.split('@')[0] }));
          router.push('/dashboard');
          return 'Welcome back!';
        },
        error: 'Login failed',
      }
    );
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-background overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <Card className="w-full max-w-sm border-2 border-foreground/10 shadow-2xl backdrop-blur-sm bg-background/80">
          <CardHeader className="space-y-1">
            <CardTitle className="text-3xl font-bold tracking-tighter text-center">LOGIN</CardTitle>
            <CardDescription className="text-center font-medium">
              Enter your credentials to access the dashboard
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="grid gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email" className="font-bold tracking-tight">EMAIL</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  required
                  className="border-2 border-foreground/20 focus:border-foreground focus:ring-0 transition-all duration-300"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password" title="Password" className="font-bold tracking-tight">PASSWORD</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="border-2 border-foreground/20 focus:border-foreground focus:ring-0 transition-all duration-300"
                />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button type="submit" className="w-full h-11 text-lg font-bold tracking-widest bg-foreground text-background hover:bg-foreground/90 transition-all">
                SIGN IN
              </Button>
              <div className="text-center text-sm font-medium">
                Don&apos;t have an account?{' '}
                <Link href="/signup" className="underline underline-offset-4 hover:opacity-70 transition-opacity">
                  Sign up
                </Link>
              </div>
            </CardFooter>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}
