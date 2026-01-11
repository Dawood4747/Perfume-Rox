
'use client';
import { Droplets, Facebook, Instagram, LogOut, Twitter } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from '@/app/actions';
import { Button } from '../ui/button';

export function Footer() {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith('/admin');

  return (
    <footer className="bg-black border-t border-primary/20 py-12 mt-auto">
      <div className="container mx-auto px-4 text-center text-foreground/60">
        <div className="flex justify-center items-center mb-6">
          <Droplets className="h-6 w-6 text-primary" />
          <span className="ml-2 font-bold font-headline text-lg text-primary">Perfume Rox</span>
        </div>
        <div className="flex justify-center gap-6 mb-6">
          <Link href="#" className="text-primary hover:text-primary/80 transition-colors"><Facebook /></Link>
          <Link href="#" className="text-primary hover:text-primary/80 transition-colors"><Instagram /></Link>
          <Link href="#" className="text-primary hover:text-primary/80 transition-colors"><Twitter /></Link>
        </div>
        <p>&copy; {new Date().getFullYear()} Perfume Rox. All Rights Reserved.</p>
        <div className="mt-2 text-sm">
          <Link href="#" className="hover:text-foreground/80 transition-colors">Privacy Policy</Link>
          <span className="mx-2">|</span>
          <Link href="#" className="hover:text-foreground/80 transition-colors">Terms of Service</Link>
           <span className="mx-2">|</span>
           {isAdminRoute ? (
             <form action={signOut} className="inline">
                <button type="submit" className="hover:text-foreground/80 transition-colors">
                    Admin Logout
                </button>
             </form>
           ) : (
            <Link href="/login" className="hover:text-foreground/80 transition-colors">Admin Login</Link>
           )}
        </div>
      </div>
    </footer>
  )
}
