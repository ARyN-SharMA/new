import { Heart } from "lucide-react"

const contributors = [
  "Aryan Sharma",
  "Divyam Dangayach",
  "Hitesh Tiwari",
  "Tushar Raghwani",
  "Brind Akabari",
  "Anshul Ailani",
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30 py-8">
      <div className="container px-4">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>Compiled with</span>
            <Heart className="h-4 w-4 text-red-500 fill-current" />
            <span>by your seniors</span>
          </div>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
            {contributors.map((name) => (
              <span key={name}>{name}</span>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">BITS Pilani | II Semester 2025-26 | Unofficial Guide</p>
        </div>
      </div>
    </footer>
  )
}
