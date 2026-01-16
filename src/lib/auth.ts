import { NextAuthOptions } from 'next-auth'
import { PrismaAdapter } from '@next-auth/prisma-adapter'
import CredentialsProvider from 'next-auth/providers/credentials'
import GoogleProvider from 'next-auth/providers/google'
import { db } from '@/lib/db'

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(db),
  session: {
    strategy: 'jwt',
  },
  pages: {
    signIn: '/auth/signin',
    signOut: '/auth/signout',
    error: '/auth/error',
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    }),
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email) {
          throw new Error('Email is required')
        }

        // For demo purposes, we'll create or get user by email
        // In production, you would verify the password
        let user = await db.user.findUnique({
          where: { email: credentials.email },
        })

        // If user doesn't exist, create them (demo mode)
        if (!user) {
          user = await db.user.create({
            data: {
              email: credentials.email,
              name: credentials.email.split('@')[0],
              xp: 0,
              level: 1,
              streak: 0,
              maxStreak: 0,
            },
          })
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id
      }

      if (account?.provider === 'google' && !user) {
        // On first login with Google, create user with gamification fields
        const existingUser = await db.user.findUnique({
          where: { email: token.email! },
        })

        if (existingUser) {
          token.id = existingUser.id
          token.xp = existingUser.xp
          token.level = existingUser.level
          token.streak = existingUser.streak
        }
      }

      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
      }
      return session
    },
  },
  events: {
    async signIn({ user, account, profile }) {
      // Initialize gamification fields for new users
      if (account?.provider === 'google') {
        const dbUser = await db.user.upsert({
          where: { email: user.email! },
          update: {
            name: user.name,
            image: user.image,
          },
          create: {
            email: user.email!,
            name: user.name,
            image: user.image,
            xp: 0,
            level: 1,
            streak: 0,
            maxStreak: 0,
          },
        })
      }
    },
  },
}