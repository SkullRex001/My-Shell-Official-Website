import { Button } from "@/components/ui/button"
import { CommitTimeline } from "@/components/commit-timeline"
import { ArrowLeft, Terminal, Github } from "lucide-react"
import Link from "next/link"

export default function DevTimelinePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Grid Pattern Background */}
      <div className="fixed inset-0 grid-pattern opacity-20 pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 border-b border-border/50 backdrop-blur">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-foreground">MyShell</span>
          </div>
          <Button asChild>
            <a href="https://github.com/SkullRex001/MyShell" target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4 mr-2" />
              GitHub
            </a>
          </Button>
        </div>
      </header>

      {/* Back Button */}
      <div className="relative z-10 container mx-auto px-4 pt-8">
        <Button variant="ghost" asChild>
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>
      </div>

      {/* Development Timeline Section */}
      <section className="relative z-10 container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Development Timeline</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Track the continuous evolution of MyShell with recent commits and feature additions
          </p>
        </div>
        <CommitTimeline />
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Terminal className="w-6 h-6 text-primary" />
              <span className="font-semibold">MyShell</span>
              <span className="text-muted-foreground">v1.0.0 Beta</span>
            </div>
            <div className="text-sm text-muted-foreground">Built with ❤️ for the Linux community</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
