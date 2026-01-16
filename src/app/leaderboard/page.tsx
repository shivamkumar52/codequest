'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Trophy, Medal, Award, Star, Crown, Zap, Target } from 'lucide-react'

const leaderboardData = [
  {
    rank: 1,
    name: 'virat',
    username: '@virat',
    avatar: 'AJ',
    level: 45,
    xp: 12500,
    coursesCompleted: 8,
    badges: 24,
    streak: 30
  },
  {
    rank: 2,
    name: 'Shivam',
    username: '@shivam',
    avatar: 'SC',
    level: 42,
    xp: 11800,
    coursesCompleted: 7,
    badges: 21,
    streak: 28
  },
  {
    rank: 3,
    name: 'shashwat',
    username: '@shashwat',
    avatar: 'MR',
    level: 40,
    xp: 10500,
    coursesCompleted: 6,
    badges: 19,
    streak: 25
  },
  {
    rank: 4,
    name: 'Rohit',
    username: '@rohit',
    avatar: 'EW',
    level: 38,
    xp: 9800,
    coursesCompleted: 6,
    badges: 18,
    streak: 22
  },
  {
    rank: 5,
    name: 'sachin',
    username: '@sachin',
    avatar: 'DK',
    level: 36,
    xp: 9200,
    coursesCompleted: 5,
    badges: 17,
    streak: 20
  },
  {
    rank: 6,
    name: 'Rahul',
    username: '@rahul',
    avatar: 'LP',
    level: 35,
    xp: 8700,
    coursesCompleted: 5,
    badges: 16,
    streak: 18
  },
  {
    rank: 7,
    name: 'mahesh',
    username: '@mahesh',
    avatar: 'JB',
    level: 33,
    xp: 8200,
    coursesCompleted: 5,
    badges: 15,
    streak: 15
  },
  {
    rank: 8,
    name: 'abd',
    username: '@abd',
    avatar: 'ST',
    level: 31,
    xp: 7600,
    coursesCompleted: 4,
    badges: 14,
    streak: 14
  },
  {
    rank: 9,
    name: 'Ryan Martinez',
    username: '@ryanm',
    avatar: 'RM',
    level: 30,
    xp: 7200,
    coursesCompleted: 4,
    badges: 13,
    streak: 12
  },
  {
    rank: 10,
    name: 'Nina Patel',
    username: '@ninap',
    avatar: 'NP',
    level: 29,
    xp: 6800,
    coursesCompleted: 4,
    badges: 12,
    streak: 10
  }
]

function RankIcon({ rank }: { rank: number }) {
  if (rank === 1) return <Crown className="h-5 w-5 text-yellow-500" />
  if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />
  if (rank === 3) return <Award className="h-5 w-5 text-amber-600" />
  return <span className="text-sm font-semibold w-5 text-center">{rank}</span>
}

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1) {
    return <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white border-0">
      #1
    </Badge>
  }
  if (rank === 2) {
    return <Badge className="bg-gradient-to-r from-gray-300 to-gray-500 text-white border-0">
      #2
    </Badge>
  }
  if (rank === 3) {
    return <Badge className="bg-gradient-to-r from-amber-500 to-amber-700 text-white border-0">
      #3
    </Badge>
  }
  return <Badge variant="secondary">#{rank}</Badge>
}

export default function LeaderboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-700 dark:text-purple-300 px-4 py-2 rounded-full text-sm font-medium">
            <Trophy className="h-4 w-4" />
            <span>Leaderboard</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Top Learners
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See who's mastering their coding skills and earning most XP
          </p>
        </div>

        {/* Top 3 Players */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {leaderboardData.slice(0, 3).map((player, index) => (
            <Card key={player.rank} className={`text-center ${
              player.rank === 1 ? 'bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20 border-yellow-200 dark:border-yellow-800' :
              player.rank === 2 ? 'bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-950/20 dark:to-slate-950/20 border-gray-200 dark:border-gray-800' :
              'bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border-amber-200 dark:border-amber-800'
            }`}>
              <CardHeader>
                <div className="flex flex-col items-center gap-3">
                  <RankIcon rank={player.rank} />
                  <Avatar className="w-20 h-20 border-4 border-background">
                    <AvatarFallback className={`text-xl font-bold ${
                      player.rank === 1 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-white' :
                      player.rank === 2 ? 'bg-gradient-to-br from-gray-300 to-gray-500 text-white' :
                      'bg-gradient-to-br from-amber-500 to-amber-700 text-white'
                    }`}>
                      {player.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-xl font-bold">{player.name}</h3>
                    <p className="text-sm text-muted-foreground">{player.username}</p>
                  </div>
                  <RankBadge rank={player.rank} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-center gap-2">
                    <Zap className="h-4 w-4 text-yellow-500" />
                    <span className="text-2xl font-bold">{player.xp.toLocaleString()}</span>
                    <span className="text-muted-foreground">XP</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center justify-center gap-1 text-muted-foreground">
                      <Star className="h-3 w-3" />
                      <span>Level {player.level}</span>
                    </div>
                    <div className="flex items-center justify-center gap-1 text-muted-foreground">
                      <Target className="h-3 w-3" />
                      <span>{player.streak} day streak</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Rest of Leaderboard */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">All Rankings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {leaderboardData.map((player) => (
                <div
                  key={player.rank}
                  className={`flex items-center gap-4 p-4 rounded-lg transition-colors ${
                    player.rank <= 3 ? 'bg-muted/50' : 'hover:bg-muted/30'
                  }`}
                >
                  <div className="flex-shrink-0 w-8">
                    <RankIcon rank={player.rank} />
                  </div>
                  <Avatar className="w-10 h-10">
                    <AvatarFallback>{player.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold truncate">{player.name}</h3>
                      <span className="text-sm text-muted-foreground hidden sm:inline-block">
                        {player.username}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                      <span className="flex items-center gap-1">
                        <Star className="h-3 w-3" />
                        Level {player.level}
                      </span>
                      <span className="hidden sm:inline-block">•</span>
                      <span className="hidden sm:inline-block">
                        {player.coursesCompleted} courses
                      </span>
                      <span className="hidden sm:inline-block">•</span>
                      <span className="hidden sm:inline-block">
                        {player.badges} badges
                      </span>
                      <span className="flex items-center gap-1">
                        <Target className="h-3 w-3" />
                        {player.streak} day streak
                      </span>
                    </div>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <div className="flex items-center gap-1.5">
                      <Zap className="h-4 w-4 text-yellow-500" />
                      <span className="font-bold text-lg">{player.xp.toLocaleString()}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">XP</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}