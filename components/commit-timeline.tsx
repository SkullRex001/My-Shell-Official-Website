import { GitCommit, Calendar } from "lucide-react"

interface Commit {
  message: string
  date: string
}

const commits: Commit[] = [
  { message: "double pipe feature with bugs", date: "Oct 8, 2025" },
  { message: "pipe echo bug fixed", date: "Oct 6, 2025" },
  { message: "restructure 4", date: "Oct 4, 2025" },
  { message: "restructure 3", date: "Oct 4, 2025" },
  { message: "restructure 2", date: "Oct 3, 2025" },
  { message: "restructure 1", date: "Oct 2, 2025" },
  { message: "pipeline for exe only", date: "Oct 1, 2025" },
  { message: "auto complete , execvp implemented", date: "Sep 29, 2025" },
  { message: "auto compelete , navigation , history", date: "Sep 27, 2025" },
  { message: "append stdout and stderr to file feature", date: "Sep 24, 2025" },
  { message: "redirect stderr feature", date: "Sep 24, 2025" },
  { message: "fixed redirecting stdout", date: "Sep 24, 2025" },
  { message: "redirect stdout", date: "Sep 24, 2025" },
  { message: "improved backslash and quotes feature", date: "Sep 21, 2025" },
  { message: "backslash feature", date: "Sep 19, 2025" },
  { message: "double quote and cat command implemented", date: "Sep 16, 2025" },
  { message: "single quotes feature in echo", date: "Sep 16, 2025" },
  { message: "support of ~ added", date: "Sep 15, 2025" },
  { message: "execute command , set->map", date: "Sep 15, 2025" },
  { message: "lint", date: "Sep 14, 2025" },
  { message: "echo , ls , exit feature added", date: "Sep 14, 2025" },
]

// Group commits by date
const groupedCommits = commits.reduce(
  (acc, commit) => {
    if (!acc[commit.date]) {
      acc[commit.date] = []
    }
    acc[commit.date].push(commit)
    return acc
  },
  {} as Record<string, Commit[]>,
)

export function CommitTimeline() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="space-y-12">
        {Object.entries(groupedCommits).map(([date, dateCommits]) => (
          <div key={date} className="space-y-6">
            <div className="flex items-center gap-3 sticky top-0 bg-gradient-to-r from-background via-background/95 to-background backdrop-blur-xl py-3 z-10 border-b border-primary/20">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 border border-primary/20">
                <Calendar className="w-4 h-4 text-primary" />
              </div>
              <h3 className="text-base font-bold text-foreground tracking-wide">{date}</h3>
            </div>

            <div className="space-y-4 pl-8 relative before:absolute before:left-0 before:top-0 before:bottom-0 before:w-0.5 before:bg-gradient-to-b before:from-primary/50 before:via-primary/30 before:to-transparent">
              {dateCommits.map((commit, idx) => (
                <div key={`${date}-${idx}`} className="relative pl-8 group">
                  <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-primary border-4 border-background shadow-lg shadow-primary/50 group-hover:scale-125 group-hover:shadow-primary/80 transition-all duration-300 z-10" />

                  <div className="bg-card/50 backdrop-blur border border-border/50 rounded-lg p-4 group-hover:border-primary/50 group-hover:bg-card/80 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300">
                    <div className="flex items-start gap-3">
                      <GitCommit className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <p className="text-foreground font-medium leading-relaxed">{commit.message}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
