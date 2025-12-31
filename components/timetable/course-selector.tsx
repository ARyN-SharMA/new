"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Star, AlertTriangle, CheckCircle2 } from "lucide-react"
import type { Course, Session } from "@/lib/course-data"
import { getRemarkColor, getRemarkBg } from "@/lib/course-data"

interface CourseSelectorProps {
  course: Course
  selectedLecture: Session | null
  selectedTutorial: Session | null
  selectedLab: Session | null
  onSelectLecture: (session: Session | null) => void
  onSelectTutorial: (session: Session | null) => void
  onSelectLab: (session: Session | null) => void
  clashingSessions: Set<string>
}

function SessionSelect({
  label,
  sessions,
  selected,
  onSelect,
  courseId,
  clashingSessions,
}: {
  label: string
  sessions: Session[]
  selected: Session | null
  onSelect: (session: Session | null) => void
  courseId: string
  clashingSessions: Set<string>
}) {
  if (sessions.length === 0) return null

  return (
    <div className="space-y-2">
      <Label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</Label>
      <Select
        value={selected?.section || "none"}
        onValueChange={(value) => {
          if (value === "none") {
            onSelect(null)
          } else {
            const session = sessions.find((s) => s.section === value)
            if (session) onSelect(session)
          }
        }}
      >
        <SelectTrigger className="w-full bg-background">
          <SelectValue placeholder={`Select ${label}`} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="none">
            <span className="text-muted-foreground">Not selected</span>
          </SelectItem>
          {sessions.map((session) => {
            const sessionKey = `${courseId}-${session.type}-${session.section}`
            const hasClash = clashingSessions.has(sessionKey)
            return (
              <SelectItem key={session.section} value={session.section}>
                <div className="flex items-center gap-2">
                  {hasClash && <AlertTriangle className="h-3 w-3 text-red-500" />}
                  <span className="font-mono">{session.section}</span>
                  <span className="text-muted-foreground">-</span>
                  <span className="truncate max-w-[150px]">{session.instructor}</span>
                  <span className={`${getRemarkColor(session.remarks)}`}>({session.rating}/10)</span>
                </div>
              </SelectItem>
            )
          })}
        </SelectContent>
      </Select>
      {selected && (
        <div className={`p-3 rounded-lg border text-sm ${getRemarkBg(selected.remarks)}`}>
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <div className="font-medium">{selected.instructor}</div>
              <div className="text-xs text-muted-foreground">
                {selected.days} | Hr {selected.hours} | Room {selected.room}
              </div>
              <Badge variant="outline" className={`text-xs ${getRemarkColor(selected.remarks)}`}>
                {selected.remarks}
              </Badge>
            </div>
            <div className="flex items-center gap-1 text-amber-400">
              <Star className="h-4 w-4 fill-current" />
              <span className="font-bold">{selected.rating}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function CourseSelector({
  course,
  selectedLecture,
  selectedTutorial,
  selectedLab,
  onSelectLecture,
  onSelectTutorial,
  onSelectLab,
  clashingSessions,
}: CourseSelectorProps) {
  const hasAllRequired =
    (course.lectures.length === 0 || selectedLecture) &&
    (course.tutorials.length === 0 || selectedTutorial) &&
    (course.labs.length === 0 || selectedLab)

  return (
    <Card className={`transition-all ${hasAllRequired ? "border-green-500/30" : "border-border"}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="text-lg">{course.name}</CardTitle>
            <Badge
              variant="secondary"
              className={`mt-1 ${
                course.group === "common"
                  ? "bg-purple-500/20 text-purple-300"
                  : course.group === "A"
                    ? "bg-blue-500/20 text-blue-300"
                    : "bg-emerald-500/20 text-emerald-300"
              }`}
            >
              {course.group === "common" ? "Common" : `Group ${course.group}`}
            </Badge>
          </div>
          {hasAllRequired && <CheckCircle2 className="h-5 w-5 text-green-500" />}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <SessionSelect
          label="Lecture"
          sessions={course.lectures}
          selected={selectedLecture}
          onSelect={onSelectLecture}
          courseId={course.id}
          clashingSessions={clashingSessions}
        />
        <SessionSelect
          label="Tutorial"
          sessions={course.tutorials}
          selected={selectedTutorial}
          onSelect={onSelectTutorial}
          courseId={course.id}
          clashingSessions={clashingSessions}
        />
        <SessionSelect
          label="Lab"
          sessions={course.labs}
          selected={selectedLab}
          onSelect={onSelectLab}
          courseId={course.id}
          clashingSessions={clashingSessions}
        />
      </CardContent>
    </Card>
  )
}
