import NextAuth, { NextAuthOptions, DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      role: string;
    } & DefaultSession['user'];
  }

  interface User {
    id: string;
    role: string;
  }
}

import Credentials from 'next-auth/providers/credentials';
import { prisma } from './db';

// Simple password comparison for demo - in production use bcryptjs or similar
async function comparePasswords(password: string, hash: string): Promise<boolean> {
  return password === hash; // For demo purposes - replace with proper bcrypt in production
}

import crypto from 'crypto';

const defaultUrl = process.env.NEXTAUTH_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:9003');
if (!process.env.NEXTAUTH_URL) process.env.NEXTAUTH_URL = defaultUrl;

const secret = process.env.NEXTAUTH_SECRET || crypto.randomBytes(32).toString('hex');
if (!process.env.NEXTAUTH_SECRET) process.env.NEXTAUTH_SECRET = secret;

export const authOptions: NextAuthOptions = {
  session: { strategy: 'jwt' },
  pages: { signIn: '/login' },
  providers: [
    Credentials({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        try {
          const user = await prisma.user.findUnique({
            where: { email: credentials.email }
          });

          if (!user) {
            // Create the admin user if it doesn't exist (only for admin@example.com)
            if (credentials.email === 'admin@example.com') {
              try {
                await prisma.user.create({
                  data: {
                    email: 'admin@example.com',
                    name: 'Admin User',
                    passwordHash: 'password', // For demo purposes
                    role: 'ADMIN',
                  },
                });
                // Try to find the user again after creation
                const createdUser = await prisma.user.findUnique({
                  where: { email: credentials.email }
                });
                if (createdUser && createdUser.passwordHash && await comparePasswords(credentials.password, createdUser.passwordHash)) {
                  return {
                    id: createdUser.id,
                    email: createdUser.email,
                    name: createdUser.name,
                    role: createdUser.role
                  };
                }
              } catch (createError) {
                // User might already exist
              }
            }
            return null;
          }

          if (!user.passwordHash) {
            return null;
          }

          const valid = await comparePasswords(credentials.password, user.passwordHash);
          if (!valid) return null;

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role
          };
        } catch (error) {
          console.error('Auth error:', error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    },
  },
};


