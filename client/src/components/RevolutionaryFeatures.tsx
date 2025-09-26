import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Zap, Layers, GraduationCap, Shield, Brain } from "lucide-react"

const features = [
  {
    title: "Zero-Configuration Philosophy",
    subtitle: "There Is No Configuration File",
    icon: Zap,
    color: "text-primary",
    bgColor: "bg-primary/5",
    points: [
      "Modules don't define logic - they enforce externally supplied rules",
      "YAML-based SmartContracts stored locally with distributed ledger metadata", 
      "Business rules evolve without code changes",
      "Complete transparency without vendor lock-in"
    ]
  },
  {
    title: "Two-Tier Distributed Architecture",
    subtitle: "Node-Level + Centralized Intelligence",
    icon: Layers,
    color: "text-chart-2", 
    bgColor: "bg-chart-2/5",
    points: [
      "Node-level enforcement with centralized intelligence coordination",
      "Embedded agents handle local operations while central systems orchestrate enterprise-wide oversight",
      "Triple-hub architecture separating Floor operations from Business Intelligence From Vault storage",
      "Offline operation capability with eventual consistency and autonomous node security"
    ]
  },
  {
    title: "Embedded Training & Safety Validation",
    subtitle: "Real-Time Competency Verification",
    icon: GraduationCap,
    color: "text-chart-3",
    bgColor: "bg-chart-3/5", 
    points: [
      "Training and safety tokens embedded directly into SmartContract execution",
      "Token governance system (Access, Audit, Certified, Training, Safety, Utility) with competency validation",
      "Real-time safety monitoring with automatic operation blocking and PPE detection",
      "Voice-accessible operational intelligence with plain-speech interaction and offline emergency lookup"
    ]
  },
  {
    title: "Immutable Operational Integrity",
    subtitle: "Mathematical Proof of Execution",
    icon: Shield,
    color: "text-destructive",
    bgColor: "bg-destructive/5",
    points: [
      "Modular distributed ledger where every module maintains independent hash-linked chains",
      "Node-level AuditLogger with passive event hashing and zero runtime interference", 
      "Real-time rule enforcement blocking non-compliant actions at machine edge",
      "Mathematical proof of process execution with total trust scoring"
    ]
  },
  {
    title: "Distributed Intelligence & Rule Enforcement", 
    subtitle: "Advisory AI with Local Enforcement",
    icon: Brain,
    color: "text-chart-4",
    bgColor: "bg-chart-4/5",
    points: [
      "SMART Functions embedded in every module - local rule enforcement without central AI dependency",
      "Advisory-only Central AI - provides improvement suggestions and pattern analysis, never makes operational decisions",
      "Distributed autonomous decision-making - each module intelligently enforces rules without external coordination",
      "Real-time rule validation - SMART Functions prevent violations instantly at the point of operation",
      "AI-driven insights - Central AI analyzes operational data to suggest process improvements and optimizations"
    ]
  }
]

export default function RevolutionaryFeatures() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Revolutionary Features</h1>
        <p className="text-xl text-muted-foreground">Innovation Beyond Traditional Business Systems</p>
      </div>

      <div className="space-y-6">
        {features.map((feature, index) => (
          <Card key={index} className={`p-6 hover-elevate ${feature.bgColor}`} data-testid={`feature-${index}`}>
            <div className="flex items-start gap-4">
              <div className={`${feature.color} mt-1 p-3 rounded-lg bg-white/50`}>
                <feature.icon className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-2xl font-bold">{feature.title}</h3>
                </div>
                <p className="text-lg text-muted-foreground mb-4 italic">
                  {feature.subtitle}
                </p>
                <ul className="space-y-3">
                  {feature.points.map((point, pointIndex) => (
                    <li key={pointIndex} className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full ${feature.color.replace('text-', 'bg-')} mt-2 flex-shrink-0`}></div>
                      <span className="text-sm leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-8 bg-gradient-to-br from-primary/10 to-chart-4/10">
        <div className="text-center space-y-6">
          <h3 className="text-2xl font-bold">The SMART Advantage</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary" data-testid="text-zero-config">Zero</div>
              <div className="text-sm text-muted-foreground">Configuration Files</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-chart-2" data-testid="text-real-time">Real-Time</div>
              <div className="text-sm text-muted-foreground">Rule Enforcement</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-destructive" data-testid="text-mathematical">Mathematical</div>
              <div className="text-sm text-muted-foreground">Proof of Execution</div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}