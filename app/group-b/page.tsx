import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CourseCard } from "@/components/course-card"
import { getCoursesByGroup } from "@/lib/course-data"
import { Badge } from "@/components/ui/badge"

export default function GroupBPage() {
  const courses = getCoursesByGroup("B")

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 py-8">
        <div className="container px-4">
          <div className="mb-8 space-y-2">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold">Group B Courses</h1>
              <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-300">
                Dual Degree / Chemical / Manu. / Civil
              </Badge>
            </div>
            <p className="text-muted-foreground">
              Specialized recommendations tailored for dual degree, Chemical, Civil, and Manufacturing students.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
