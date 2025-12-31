import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowRight, Calendar, BookOpen, Users, AlertTriangle, Sparkles } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
          <div className="container px-4 relative">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                <Sparkles className="h-4 w-4" />
                II Semester 2025-26
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground text-balance">{"The Fresher's Guide"}</h1>
              <p className="text-lg text-muted-foreground text-pretty">
                Your complete roadmap to conquering second-semester courses at{" "}
                <span className="text-foreground font-semibold">B.I.T.S. Pilani</span>
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-4">
                <Link href="/timetable">
                  <Button size="lg" className="gap-2">
                    <Calendar className="h-5 w-5" />
                    Generate Timetable
                  </Button>
                </Link>
                <Link href="/group-a">
                  <Button size="lg" variant="outline" className="gap-2 bg-transparent">
                    View Courses
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Warning Banner */}
        <section className="py-4 bg-amber-500/10 border-y border-amber-500/30">
          <div className="container px-4">
            <div className="flex items-center justify-center gap-2 text-amber-500 text-sm text-center">
              <AlertTriangle className="h-4 w-4 flex-shrink-0" />
              <span>
                This guide is based on the tentative timetable. Always verify with the official registration portal.
              </span>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16">
          <div className="container px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link href="/group-a" className="group">
                <Card className="h-full transition-all hover:border-blue-500/50 hover:bg-blue-500/5">
                  <CardHeader>
                    <div className="h-12 w-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-2">
                      <BookOpen className="h-6 w-6 text-blue-400" />
                    </div>
                    <CardTitle className="flex items-center gap-2">
                      Group A
                      <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </CardTitle>
                    <CardDescription>Single Degree Students</CardDescription>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    Fundamentals of Chemistry, Electrical Sciences, Oscillation And Waves + Common Courses
                  </CardContent>
                </Card>
              </Link>

              <Link href="/group-b" className="group">
                <Card className="h-full transition-all hover:border-emerald-500/50 hover:bg-emerald-500/5">
                  <CardHeader>
                    <div className="h-12 w-12 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-2">
                      <Users className="h-6 w-6 text-emerald-400" />
                    </div>
                    <CardTitle className="flex items-center gap-2">
                      Group B
                      <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </CardTitle>
                    <CardDescription>Dual Degree, Chemical, Manu., Civil</CardDescription>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    Intro to Bio Science, Computer Programming, Technical Report Writing + Common Courses
                  </CardContent>
                </Card>
              </Link>

              <Link href="/timetable" className="group md:col-span-2 lg:col-span-1">
                <Card className="h-full transition-all hover:border-purple-500/50 hover:bg-purple-500/5">
                  <CardHeader>
                    <div className="h-12 w-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-2">
                      <Calendar className="h-6 w-6 text-purple-400" />
                    </div>
                    <CardTitle className="flex items-center gap-2">
                      Timetable Generator
                      <Sparkles className="h-4 w-4 text-purple-400" />
                    </CardTitle>
                    <CardDescription>Build Your Perfect Schedule</CardDescription>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    Select your courses, pick professors, detect clashes, and generate a beautiful timetable instantly.
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>
        </section>

        {/* Quick Info Section */}
        <section className="py-16 bg-muted/30">
          <div className="container px-4">
            <h2 className="text-2xl font-bold text-center mb-8">Rating Legend</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
              {[
                { label: "God", color: "text-yellow-400 bg-yellow-400/10" },
                { label: "Demi-God", color: "text-amber-400 bg-amber-400/10" },
                { label: "Highly Rec.", color: "text-emerald-400 bg-emerald-400/10" },
                { label: "Recommended", color: "text-green-400 bg-green-400/10" },
                { label: "Decent", color: "text-blue-400 bg-blue-400/10" },
                { label: "Unknown", color: "text-muted-foreground bg-muted" },
                { label: "Avoid", color: "text-orange-400 bg-orange-400/10" },
                { label: "Horrendous", color: "text-red-400 bg-red-400/10" },
              ].map((item) => (
                <div key={item.label} className={`px-3 py-2 rounded-lg text-center text-sm font-medium ${item.color}`}>
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
