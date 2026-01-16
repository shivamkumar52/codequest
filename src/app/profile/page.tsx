'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Trophy, Flame, Star, Target, Zap, BookOpen, Medal, Award } from 'lucide-react'

export default function ProfilePage() {
  // Mock user data - in real app this would come from API
  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    xp: 1500,
    level: 2,
    currentStreak: 7,
    maxStreak: 14,
    completedLessons: 12,
    totalLessons: 100,
    badges: [
      { id: 1, name: 'First Steps', icon: '🌟', description: 'Complete your first lesson', rarity: 'common' },
      { id: 2, name: 'Code Master', icon: '💻', description: 'Complete 10 lessons', rarity: 'common' },
      { id: 3, name: 'Week Warrior', icon: '🔥', description: '7-day streak', rarity: 'rare' },
    ],
  }

  const xpForNextLevel = (user.level + 1) * 1000 - user.xp
  const progressPercentage = (user.xp / ((user.level + 1) * 1000)) * 100

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-900/5 via-background to-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 text-white flex items-center justify-center">
              <BookOpen className="h-6 w-6" />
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

          <Link href="/auth/signin">
            <div className="px-4 py-2 rounded-md bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-medium hover:scale-105 transition-transform">
              Sign In
            </div>
          </Link>
        </div>
      </nav>

      {/* Profile Header */}
      <div className="container mx-auto px-4 py-8">
        <Card className="border-2 bg-gradient-to-br from-purple-500/10 to-pink-500/10">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <Avatar className="h-24 w-24 border-4 border-white shadow-lg">
                <AvatarFallback className="bg-gradient-to-br from-purple-600 to-pink-600 text-white text-2xl font-bold">
                  JD
                </AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2">{user.name}</h1>
                <p className="text-muted-foreground">{user.email}</p>
                <div className="flex gap-2 mt-3">
                  <Badge variant="secondary">Level {user.level}</Badge>
                  <Badge variant="outline">
                    <Flame className="h-3 w-3 mr-1 text-orange-500" />
                    {user.currentStreak} day streak
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stats Cards */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6 text-center">
              <Trophy className="h-8 w-8 mx-auto mb-3 text-purple-600" />
              <div className="text-3xl font-bold text-purple-600 mb-1">{user.xp.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Total XP</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Star className="h-8 w-8 mx-auto mb-3 text-purple-600" />
              <div className="text-3xl font-bold text-purple-600 mb-1">{user.level}</div>
              <div className="text-sm text-muted-foreground">Current Level</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Target className="h-8 w-8 mx-auto mb-3 text-purple-600" />
              <div className="text-3xl font-bold text-purple-600 mb-1">{user.completedLessons}/{user.totalLessons}</div>
              <div className="text-sm text-muted-foreground">Lessons Completed</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Award className="h-8 w-8 mx-auto mb-3 text-purple-600" />
              <div className="text-3xl font-bold text-purple-600 mb-1">{user.badges.length}</div>
              <div className="text-sm text-muted-foreground">Badges Earned</div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Level Progress */}
      <div className="container mx-auto px-4 py-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-purple-600" />
              Level Progress
            </CardTitle>
            <CardDescription>
              {xpForNextLevel.toLocaleString()} XP to Level {user.level + 1}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Progress value={progressPercentage} className="h-4" />
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{user.xp.toLocaleString()} XP</span>
              <span className="font-semibold">{(user.level + 1) * 1000} XP</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Badges Section */}
      <div className="container mx-auto px-4 py-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Medal className="h-5 w-5 text-purple-600" />
              Achievements
            </CardTitle>
            <CardDescription>Badges you've unlocked</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {user.badges.map((badge) => (
                <Card key={badge.id} className={`border-2 ${badge.rarity === 'rare' ? 'border-yellow-500/50' : 'border-purple-500/30'}`}>
                  <CardContent className="p-4 text-center">
                    <div className="text-5xl mb-2">{badge.icon}</div>
                    <h3 className="font-semibold mb-1">{badge.name}</h3>
                    <p className="text-sm text-muted-foreground">{badge.description}</p>
                    <Badge className="mt-2" variant={badge.rarity === 'rare' ? 'default' : 'secondary'}>
                      {badge.rarity}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Continue Learning */}
      <div className="container mx-auto px-4 py-6">
        <Link href="/courses">
          <Card className="group cursor-pointer hover:scale-105 transition-transform border-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10">
            <CardContent className="p-8 text-center">
              <div className="flex items-center justify-center gap-3 mb-3">
                <BookOpen className="h-8 w-8 text-purple-600" />
                <div className="text-2xl font-bold">Continue Learning</div>
              </div>
              <p className="text-muted-foreground">Pick up where you left off</p>
              <Zap className="h-6 w-6 mx-auto mt-4 text-purple-600 group-hover:translate-x-2 transition-transform" />
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Footer */}
      <footer className="mt-auto border-t bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 text-white flex items-center justify-center">
                <Star className="h-4 w-4" />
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