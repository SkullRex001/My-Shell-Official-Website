import { Card } from "@/components/ui/card"

const features = [
  {
    title: "Lightning Fast",
    description: "Built in C++ for maximum performance with minimal resource usage",
    stat: "99.9%",
    detail: "Uptime reliability",
  },
  {
    title: "Ultra Lightweight",
    description: "Minimal memory footprint, perfect for embedded systems and servers",
    stat: "<5MB",
    detail: "Memory usage",
  },
  {
    title: "Linux Native",
    description: "Designed specifically for Linux environments with full POSIX compliance",
    stat: "100%",
    detail: "Linux compatible",
  },
]

export function FeatureGrid() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map((feature, index) => (
        <Card
          key={index}
          className="p-6 bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-colors"
        >
          <div className="space-y-4">
            <div className="text-3xl font-bold text-primary">{feature.stat}</div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground mb-2">{feature.description}</p>
              <div className="text-xs text-primary">{feature.detail}</div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
