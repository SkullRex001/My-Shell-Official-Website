"use client"

import { useState, useEffect } from "react"

const commands = [
  {
    command: "ls -la",
    output:
      "total 48\ndrwxr-xr-x  8 user user 4096 Dec 15 10:30 .\ndrwxr-xr-x  3 user user 4096 Dec 14 09:15 ..\n-rw-r--r--  1 user user  220 Dec 14 09:15 .bashrc\n-rw-r--r--  1 user user  807 Dec 14 09:15 .profile",
  },
  {
    command: "myshell --version",
    output: "MyShell v2.1.3\nBuilt with C++ for maximum performance\nLightweight • Fast • Reliable",
  },
  { command: 'echo "Hello from MyShell!"', output: "Hello from MyShell!" },
  {
    command: "ps aux | grep myshell",
    output: "user     1234  0.1  0.2  12345  6789 pts/0   S+   10:30   0:00 myshell",
  },
]

export function AnimatedTerminal() {
  const [currentCommand, setCurrentCommand] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [showOutput, setShowOutput] = useState(false)
  const [isTyping, setIsTyping] = useState(true)

  useEffect(() => {
    const command = commands[currentCommand]
    let index = 0

    if (isTyping) {
      const typeInterval = setInterval(() => {
        if (index < command.command.length) {
          setDisplayText(command.command.slice(0, index + 1))
          index++
        } else {
          setIsTyping(false)
          setShowOutput(true)
          clearInterval(typeInterval)

          setTimeout(() => {
            setShowOutput(false)
            setDisplayText("")
            setIsTyping(true)
            setCurrentCommand((prev) => (prev + 1) % commands.length)
          }, 3000)
        }
      }, 100)

      return () => clearInterval(typeInterval)
    }
  }, [currentCommand, isTyping])

  return (
    <div className="bg-card border border-border rounded-lg p-6 font-mono text-sm max-w-2xl mx-auto">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        <span className="ml-2 text-muted-foreground">myshell-terminal</span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center">
          <span className="text-primary mr-2">user@linux:~$</span>
          <span className="text-foreground">
            {displayText}
            {isTyping && <span className="animate-pulse">|</span>}
          </span>
        </div>

        {showOutput && (
          <div className="text-muted-foreground whitespace-pre-line pl-4 animate-in fade-in duration-500">
            {commands[currentCommand].output}
          </div>
        )}
      </div>
    </div>
  )
}
