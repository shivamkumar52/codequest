'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Gamepad2, Crown, Flame, Target, Trophy, Zap, BookOpen, ShieldCheck, Sparkles, Star, Gem, ArrowRight, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import Link from 'next/link'

export default function CoursesPage() {
  const [mounted, setMounted] = useState(false)
  const [activeTab, setActiveTab] = useState<'features' | 'courses' | 'about'>('features')
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-900 via-background/10">
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin text-4xl">⏳ Loading...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/95 transition-colors">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 text-white flex items-center justify-center">
                <Gamepad2 className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                CodeQuest
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              <Link href="/courses" className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors">
                Courses
              </Link>
              <Link href="/leaderboard" className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors">
                Leaderboard
              </Link>
              <Link href="/profile" className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors">
                Profile
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              >
                {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              </Button>
              {mounted && (
                <>
                  <Link href="/auth/signin">
                    <Button variant="default" size="sm">
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/courses">
                    <Button variant="default" size="sm">
                      Start Quest
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-background/10">
        <div className="absolute inset-0 top-0 w-full h-full pointer-events-none">
          <div className="absolute top-20 left-20 w-32 h-32 bg-purple-500/20 rounded-2xl animate-bounce" style={{ animationDelay: '0s' }}>
            <BookOpen className="h-full w-full text-purple-200" />
          </div>
          <div className="absolute top-28 right-32 w-40 h-48 bg-pink-500/20 rounded-2xl animate-bounce" style={{ animationDelay: '0.2s'}}>
            <ShieldCheck className="h-full w-full text-pink-200" />
          </div>
          <div className="absolute top-36 left-72 w-48 h-48 bg-purple-400/20 rounded-2xl animate-bounce" style={{ animationDelay: '0.4s'}}>
            <Sparkles className="h-full w-full text-purple-300" />
          </div>
          <div className="absolute top-52 right-24 w-36 h-36 bg-pink-400/20 rounded-2xl animate-bounce" style={{ animationDelay: '0.6s' }}>
            <Zap className="h-full w-full text-yellow-300" />
          </div>
        </div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="inline-flex mb-8">
              <div className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full">
                <Gamepad2 className="h-6 w-6" />
                <span>Gamified Learning</span>
              </div>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Learn to Code
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Through Adventure
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Master programming through gamified learning. Earn XP, unlock badges, and level up your coding skills in an interactive RPG-style adventure.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="text-lg px-8 py-6 h-auto bg-gradient-to-r from-purple-600 to-pink-600 hover:scale-105 transition-transform">
                <Crown className="h-5 w-5 mr-2" />
                Start Your Quest
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>

              <Button size="lg" variant="outline" className="text-lg px-8 py-6 h-auto">
                View All Courses
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-8 pt-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-900 dark:text-purple-400">100+</div>
                <div className="text-lg text-muted-foreground">Interactive Challenges</div>
              </div>
              <Separator orientation="vertical" className="h-16 hidden md:block" />
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-900 dark:text-purple-400">50K+</div>
                <div className="text-lg text-muted-foreground">Learners World-Wide</div>
              </div>
              <Separator orientation="vertical" className="h-16 hidden md:block" />
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-900 dark:text-purple-400">4.9</div>
                <div className="text-lg text-muted-foreground">Star Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full">
            <Target className="h-6 w-6" />
            <span>Core Features</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What Makes CodeQuest Special?
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We combine the best of both worlds: professional education and RPG gamification
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/20 transition-all">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full">
                  <BookOpen className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle>Interactive Code Editor</CardTitle>
              <CardDescription>
                Write and run code directly in your browser. No setup required!
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/20 transition-all">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full">
                  <Zap className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle>Instant Feedback</CardTitle>
              <CardDescription>
                Get real-time output and error messages. Learn as you code!
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/20 transition-all">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full">
                  <Trophy className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle>XP & Leveling System</CardTitle>
              <CardDescription>
                Earn XP as you complete lessons. Level up your character!
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/20 transition-all">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full">
                  <ShieldCheck className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle>Secure Code Execution</CardTitle>
              <CardDescription>
                Your code runs in a secure sandbox - no risk!
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/20 transition-all">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full">
                  <Star className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle>Achievement System</CardTitle>
              <div className="flex items-center gap-2 mt-2">
                <Gem className="h-4 w-4 text-purple-600" />
                <CardDescription className="m-0">Unlock achievement badges as you progress!</CardDescription>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/20 transition-all">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full">
                  <Crown className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle>Story-Based Learning</CardTitle>
              <div className="flex items-center gap-2 mt-2">
                <Sparkles className="h-4 w-4 text-purple-600" />
                <CardDescription className="m-0">Complete quests in a fantasy/RPG story!</CardDescription>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full">
            <Target className="h-6 w-6" />
            <span>Start Learning</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Choose Your Adventure
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Explore our curated learning paths and start your coding journey today!
          </p>
        </div>

        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="group cursor-pointer hover:scale-105 hover:shadow-xl hover:shadow-purple-500/30 transition-all border-2">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="p-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full">
                  <div className="text-4xl">⚔️</div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-2xl">JavaScript Mastery</CardTitle>
              <CardDescription className="flex flex-wrap gap-2 mt-2">
                <span>Beginner</span>
                <Badge>40 Lessons</Badge>
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="group cursor-pointer hover:scale-105 hover:shadow-xl hover:shadow-purple-500/30 transition-all border-2">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="p-4 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full">
                  <div className="text-4xl">🐍</div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-2xl">Python Mastery</CardTitle>
              <CardDescription className="flex flex-wrap gap-2 mt-2">
                <span>Beginner</span>
                <Badge>35 Lessons</Badge>
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="mt-auto border-t bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 text-white flex items-center justify-center">
                <Gamepad2 className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm font-semibold">CodeQuest</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 CodeQuest. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
