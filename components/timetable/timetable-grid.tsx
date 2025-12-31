"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DAYS, HOURS, HOUR_LABELS, DAY_SHORT, type DayName } from "@/lib/timetable-types"
import type { Course, Session } from "@/lib/course-data"
import { getRemarkColor } from "@/lib/course-data"

interface SelectedSession {
  course: Course
  session: Session
}

interface TimetableGridProps {
  selectedSessions: SelectedSession[]
}

function parseSessionSlots(session: Session): { day: DayName; hours: number[] }[] {
  const result: { day: DayName; hours: number[] }[] = []
  if (session.days === "TBA" || session.days === "-" || session.days === "Various") return result

  const dayTokens = session.days.split(" ").filter(Boolean)
  const hourStr = session.hours

  // Handle comma-separated hours for different days
  if (hourStr.includes(",")) {
    const hourParts = hourStr.split(",")
    dayTokens.forEach((dayToken, idx) => {
      const dayName = DAY_SHORT[dayToken]
      if (dayName) {
        const h = Number.parseInt(hourParts[idx] || hourParts[0])
        result.push({ day: dayName, hours: [h] })
      }
    })
  }
  // Handle hour ranges (e.g., "1-2" for labs)
  else if (hourStr.includes("-")) {
    const [start, end] = hourStr.split("-").map(Number)
    const hours = Array.from({ length: end - start + 1 }, (_, i) => start + i)
    dayTokens.forEach((dayToken) => {
      const dayName = DAY_SHORT[dayToken]
      if (dayName) {
        result.push({ day: dayName, hours })
      }
    })
  }
  // Single hour for all days
  else {
    const hour = Number.parseInt(hourStr)
    dayTokens.forEach((dayToken) => {
      const dayName = DAY_SHORT[dayToken]
      if (dayName) {
        result.push({ day: dayName, hours: [hour] })
      }
    })
  }

  return result
}

export function TimetableGrid({ selectedSessions }: TimetableGridProps) {
  // Build a map of day -> hour -> sessions
  const grid: Record<DayName, Record<number, SelectedSession[]>> = {
    Monday: {},
    Tuesday: {},
    Wednesday: {},
    Thursday: {},
    Friday: {},
    Saturday: {},
  }

  selectedSessions.forEach((selected) => {
    const slots = parseSessionSlots(selected.session)
    slots.forEach(({ day, hours }) => {
      hours.forEach((hour) => {
        if (!grid[day][hour]) grid[day][hour] = []
        grid[day][hour].push(selected)
      })
    })
  })

  const getTypeColor = (type: string) => {
    switch (type) {
      case "lecture":
        return "bg-blue-500/20 border-blue-500/40 text-blue-200"
      case "tutorial":
        return "bg-emerald-500/20 border-emerald-500/40 text-emerald-200"
      case "lab":
        return "bg-purple-500/20 border-purple-500/40 text-purple-200"
      default:
        return "bg-muted"
    }
  }

  const getShortName = (name: string) => {
    const abbrevs: Record<string, string> = {
      "Fundamentals of Chemistry": "Chem",
      "Electrical Sciences": "ES",
      "Oscillation And Waves": "OAW",
      "Intro to Bio Science": "Bio",
      "Computer Programming": "CP",
      "Technical Report Writing": "TRW",
      "Linear Algebra and Complex Variable": "LACV",
      "Probability And Statistics": "P&S",
      "Innovation And Design Thinking": "IDT",
    }
    return abbrevs[name] || name.slice(0, 4)
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Your Timetable</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse min-w-[800px]">
            <thead>
              <tr>
                <th className="p-2 text-xs font-medium text-muted-foreground border-b border-border bg-muted/30 w-20">
                  Time
                </th>
                {DAYS.map((day) => (
                  <th
                    key={day}
                    className="p-2 text-xs font-medium text-muted-foreground border-b border-border bg-muted/30"
                  >
                    {day.slice(0, 3)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {HOURS.map((hour) => (
                <tr key={hour}>
                  <td className="p-2 text-xs text-muted-foreground border-b border-r border-border bg-muted/20 whitespace-nowrap">
                    {HOUR_LABELS[hour]}
                  </td>
                  {DAYS.map((day) => {
                    const sessions = grid[day][hour] || []
                    const hasClash = sessions.length > 1
                    return (
                      <td
                        key={`${day}-${hour}`}
                        className={`p-1 border-b border-border min-h-[60px] align-top ${hasClash ? "bg-red-500/10" : ""}`}
                      >
                        {sessions.map((selected, idx) => (
                          <div
                            key={`${selected.course.id}-${selected.session.section}-${idx}`}
                            className={`p-1.5 rounded text-xs mb-1 border ${getTypeColor(selected.session.type)}`}
                          >
                            <div className="font-semibold">{getShortName(selected.course.name)}</div>
                            <div className="text-[10px] opacity-80">
                              {selected.session.section} • {selected.session.room}
                            </div>
                            <div className={`text-[10px] ${getRemarkColor(selected.session.remarks)}`}>
                              {selected.session.instructor.split(" ")[0]}
                            </div>
                          </div>
                        ))}
                        {hasClash && (
                          <Badge variant="destructive" className="text-[10px] w-full justify-center">
                            CLASH
                          </Badge>
                        )}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
