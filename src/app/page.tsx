'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { Gamepad2, BookOpen, Zap, Trophy, Code2, ArrowRight } from 'lucide-react'

export default function HomePage() {
  const courses = [
    {
      id: 'javascript',
      title: 'JavaScript Mastery',
      description: 'Master JavaScript from basics to advanced concepts',
      icon: '⚔️',
      lessons: 40,
      xp: 4000,
      link: '/courses/javascript/learn'
    },
    {
      id: 'python',
      title: 'Python Mastery',
      description: 'Learn Python programming from scratch to building applications',
      icon: '🐍',
      lessons: 35,
      xp: 3500,
      link: '/courses/python/learn'
    }
  ]

  const features = [
    {
      icon: BookOpen,
      title: 'Interactive Lessons',
      description: 'Write and run code directly in your browser'
    },
    {
      icon: Zap,
      title: 'Earn XP & Badges',
      description: 'Level up as you complete lessons'
    },
    {
      icon: Trophy,
      title: 'Track Progress',
      description: 'Monitor your learning journey'
    },
    {
      icon: Code2,
      title: 'Real Challenges',
      description: 'Solve coding problems, earn rewards'
    }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      {/* Game-Themed Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `
            linear-gradient(rgba(147, 51, 234, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(147, 51, 234, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>

        {/* Floating Geometric Shapes */}
        <div className="absolute top-20 left-10 w-32 h-32 border-2 border-purple-500/30 rotate-12 animate-[spin_20s_linear_infinite]">
          <div className="w-full h-full border border-purple-400/20 rotate-45"></div>
        </div>

        <div className="absolute top-40 right-20 w-24 h-24 border-2 border-pink-500/30 rotate-[-12deg] animate-[spin_25s_linear_infinite_reverse]">
          <div className="w-full h-full border border-pink-400/20 rotate-45"></div>
        </div>

        <div className="absolute bottom-40 left-20 w-20 h-20 border-2 border-cyan-500/30 rotate-24 animate-[spin_18s_linear_infinite]">
          <div className="w-full h-full border border-cyan-400/20 rotate-45"></div>
        </div>

        <div className="absolute top-1/3 right-1/4 w-16 h-16 border-2 border-yellow-500/30 rotate-[-24deg] animate-[spin_22s_linear_infinite_reverse]">
          <div className="w-full h-full border border-yellow-400/20 rotate-45"></div>
        </div>

        <div className="absolute bottom-1/3 left-1/3 w-28 h-28 border-2 border-green-500/30 rotate-18 animate-[spin_30s_linear_infinite]">
          <div className="w-full h-full border border-green-400/20 rotate-45"></div>
        </div>

        {/* Glowing Orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl animate-[pulse_4s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-600/10 rounded-full blur-3xl animate-[pulse_5s_ease-in-out_infinite]"></div>
        <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-cyan-600/5 rounded-full blur-3xl animate-[pulse_6s_ease-in-out_infinite]"></div>

        {/* Pixel/Grid Pattern Overlay */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: '20px 20px'
        }}></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex flex-col">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm text-purple-300 px-4 py-2 rounded-full text-sm font-medium border border-purple-500/30">
                <Gamepad2 className="h-4 w-4" />
                <span>Learn to code through adventure</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
                Start Your Coding
                <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mt-2">
                  Journey Today
                </span>
              </h1>

              <p className="text-lg md:text-xl text-purple-200/80 max-w-2xl mx-auto">
                Master programming through gamified learning. Complete challenges, earn XP, and unlock badges as you learn.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href="/courses">
                  <Button size="lg" className="text-base h-12 px-8 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                    Browse Courses
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/courses/javascript/learn">
                  <Button size="lg" variant="outline" className="text-base h-12 px-8">
                    Try Demo Lesson
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 border-y border-purple-500/20 bg-slate-900/50 backdrop-blur-sm">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-purple-400">100+</div>
                <div className="text-sm text-purple-200/70 mt-1">Lessons</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-pink-400">5K+</div>
                <div className="text-sm text-purple-200/70 mt-1">XP to Earn</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-cyan-400">8+</div>
                <div className="text-sm text-purple-200/70 mt-1">Achievement Badges</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-green-400">Free</div>
                <div className="text-sm text-purple-200/70 mt-1">Forever</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Why CodeQuest?</h2>
              <p className="text-lg text-purple-200/80 max-w-2xl mx-auto">
                Learn programming's fun way with interactive challenges and rewards
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="text-center bg-slate-900/30 backdrop-blur-sm border-purple-500/20">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mx-auto mb-4 border border-purple-500/30">
                      <feature.icon className="h-6 w-6 text-purple-400" />
                    </div>
                    <CardTitle className="text-lg text-white">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm text-purple-200/70">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Courses Section */}
        <section className="py-20 bg-slate-900/30 backdrop-blur-sm border-y border-purple-500/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Start Learning</h2>
              <p className="text-lg text-purple-200/80 max-w-2xl mx-auto">
                Choose a course and begin your coding adventure
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {courses.map((course) => (
                <Link key={course.id} href={course.link}>
                  <Card className="group hover:border-purple-400/60 transition-all cursor-pointer bg-slate-900/40 backdrop-blur-sm border-purple-500/20">
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className="text-4xl">{course.icon}</div>
                        <div className="flex-1">
                          <CardTitle className="text-xl text-white">{course.title}</CardTitle>
                          <CardDescription className="mt-2 text-purple-200/70">
                            {course.description}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-4 text-purple-200/70">
                          <span>{course.lessons} lessons</span>
                          <span>•</span>
                          <span>{course.xp} XP</span>
                        </div>
                        <ArrowRight className="h-4 w-4 text-purple-400 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link href="/courses">
                <Button variant="outline" size="lg" className="border-purple-500/50 text-purple-300 hover:bg-purple-500/20 hover:text-white hover:border-purple-400">
                  View All Courses
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">How It Works</h2>
              <p className="text-lg text-purple-200/80 max-w-2xl mx-auto">
                Start coding in just three simple steps
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-6">
              {[
                {
                  step: '01',
                  title: 'Choose a Course',
                  description: 'Browse our available courses and select one that matches your skill level and interests'
                },
                {
                  step: '02',
                  title: 'Complete Lessons',
                  description: 'Work through interactive lessons, write code, and solve coding challenges'
                },
                {
                  step: '03',
                  title: 'Earn Rewards',
                  description: 'Get XP, unlock badges, and track your progress as you master programming'
                }
              ].map((item, index) => (
                <div key={index} className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-16 h-16 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-purple-500/30">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-white">{item.title}</h3>
                    <p className="text-purple-200/70">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-slate-900/50 backdrop-blur-sm border-y border-purple-500/20">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-2xl mx-auto space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Ready to Start Learning?
              </h2>
              <p className="text-lg text-purple-200/80">
                Join thousands of learners and start your coding journey today. It's completely free!
              </p>
              <Link href="/courses">
                <Button size="lg" className="text-base h-12 px-8 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg shadow-purple-500/30">
                  Start Your Quest
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-purple-500/20 bg-slate-900/80 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white">
                  <Gamepad2 className="h-4 w-4" />
                </div>
                <span className="font-semibold text-white">CodeQuest</span>
              </div>
              <p className="text-sm text-purple-200/60">
                © 2024 CodeQuest. Learn to code through adventure.
              </p>
              <div className="flex gap-6 text-sm text-purple-200/60">
                <Link href="/courses" className="hover:text-white transition-colors">
                  Courses
                </Link>
                <Link href="/leaderboard" className="hover:text-white transition-colors">
                  Leaderboard
                </Link>
                <Link href="/auth/signin" className="hover:text-white transition-colors">
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

