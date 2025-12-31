import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CourseCard } from "@/components/course-card"
import { getCoursesByGroup } from "@/lib/course-data"
import { Badge } from "@/components/ui/badge"

export default function GroupAPage() {
  const courses = getCoursesByGroup("A")

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 py-8">
        <div className="container px-4">
          <div className="mb-8 space-y-2">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold">Group A Courses</h1>
              <Badge variant="secondary" className="bg-blue-500/20 text-blue-300">
                Single Degree
              </Badge>
            </div>
            <p className="text-muted-foreground">
              Complete course breakdown with instructor insights and recommendations for single degree students.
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
