"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"

export function GitHubStats() {
  const [commits, setCommits] = useState(0)
  const [lastCommit, setLastCommit] = useState("")

  useEffect(() => {
    // Simulate fetching GitHub data
    const fetchGitHubData = async () => {
      try {
        // In a real implementation, you would fetch from GitHub API
        // For demo purposes, we'll simulate the data
        setCommits(247)
        setLastCommit("2 hours ago")
      } catch (error) {
        console.error("Error fetching GitHub data:", error)
      }
    }

    fetchGitHubData()
  }, [])

  return (
    <Card className="p-6 bg-card/50 backdrop-blur border-border/50">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          <span className="text-sm text-muted-foreground">Live Development Status</span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-2xl font-bold text-primary">{commits}</div>
            <div className="text-sm text-muted-foreground">Total Commits</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">{lastCommit}</div>
            <div className="text-sm text-muted-foreground">Last Update</div>
          </div>
        </div>

        <div className="text-xs text-muted-foreground">✨ Actively maintained • New features being added weekly</div>
      </div>
    </Card>
  )
}
