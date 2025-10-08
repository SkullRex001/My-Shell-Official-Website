import { Button } from "@/components/ui/button"
import { AnimatedTerminal } from "@/components/animated-terminal"
import { FeatureGrid } from "@/components/feature-grid"
import { Github, Terminal, Download, Code, Play, GitBranch } from "lucide-react"
// import { CommitTimeline } from "@/components/commit-timeline"

export default function HomePage() {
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
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <a href="/dev-timeline">
                <GitBranch className="w-4 h-4 mr-2" />
                Dev Timeline
              </a>
            </Button>
            <Button asChild>
              <a href="https://github.com/SkullRex001/MyShell" target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 container mx-auto px-4 py-16 md:py-20">
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          <div className="space-y-4">
            <div className="flex justify-center mb-4">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-semibold text-sm">
                v1.0.0 Beta
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-balance">
              The Modern <span className="text-primary">Linux Shell</span> Built for Speed
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Experience the power of a lightweight, C++-powered shell designed for Linux enthusiasts. Fast, reliable,
              and constantly evolving with the community.
            </p>
          </div>

          <div className="pt-4">
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent" asChild>
              <a href="https://github.com/SkullRex001/MyShell" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5 mr-2" />
                View on GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Animated Terminal Demo */}
      <section className="relative z-10 container mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">See MyShell in Action</h2>
          <p className="text-muted-foreground">Watch the shell handle commands with lightning speed</p>
        </div>
        <AnimatedTerminal />
      </section>

      <section className="relative z-10 container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Quick Start Guide</h2>
          <div className="grid gap-6">
            {/* Step 1 */}
            <div className="border border-border/50 rounded-lg p-6 bg-card/50 backdrop-blur">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary font-bold shrink-0">
                  1
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                    <Download className="w-5 h-5" />
                    Download from GitHub
                  </h3>
                  <p className="text-muted-foreground mb-3">Clone the repository to your local machine</p>
                  <code className="block bg-muted px-4 py-3 rounded text-sm">
                    git clone https://github.com/SkullRex001/MyShell.git
                  </code>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="border border-border/50 rounded-lg p-6 bg-card/50 backdrop-blur">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary font-bold shrink-0">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                    <Code className="w-5 h-5" />
                    Build using Makefile
                  </h3>
                  <p className="text-muted-foreground mb-3">Compile the shell with a single command</p>
                  <code className="block bg-muted px-4 py-3 rounded text-sm">cd Custom-Unix-Shell && make</code>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="border border-border/50 rounded-lg p-6 bg-card/50 backdrop-blur">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary font-bold shrink-0">
                  3
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                    <Play className="w-5 h-5" />
                    Start Using
                  </h3>
                  <p className="text-muted-foreground mb-3">Launch MyShell and start exploring</p>
                  <code className="block bg-muted px-4 py-3 rounded text-sm">./myshell</code>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for Performance</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Every line of C++ code is optimized for speed, efficiency, and reliability in Linux environments.
          </p>
        </div>
        <FeatureGrid />
      </section>

      {/* Development Timeline Section */}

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
