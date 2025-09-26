import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Target, Shield, Zap, CheckCircle } from "lucide-react"

const achievements = [
  "First company to operate entirely on distributed ledger technology for operations",
  "First enterprise-grade two-tier blockchain ecosystem (not crypto speculation)", 
  "First self-enforcing business compliance system with node-level enforcement",
  "First token governance system with competency validation",
  "First immutable operational integrity with modular distributed ledgers"
]

const advantages = [
  {
    title: "For Clients",
    description: "Mathematical proof of process execution with QR-driven part validation",
    icon: Target,
    color: "text-primary"
  },
  {
    title: "For Auditors", 
    description: "Instant, verifiable audit trails with AI-driven pattern detection",
    icon: Shield,
    color: "text-chart-2"
  },
  {
    title: "For Employees",
    description: "Voice-accessible workflows with embedded safety validation", 
    icon: CheckCircle,
    color: "text-chart-3"
  },
  {
    title: "For Management",
    description: "Real-time operational visibility with SmartPO-driven dashboards",
    icon: Zap,
    color: "text-chart-4"
  }
]

const vsTraditional = [
  {
    traditional: "Trust-based compliance - 'We say we followed procedures'",
    smart: "Cryptographic proof - Mathematical verification of every step",
    category: "Verification Method"
  },
  {
    traditional: "Periodic audits - Problems discovered after damage done",
    smart: "Real-time enforcement - Violations prevented before they happen", 
    category: "Quality Control"
  },
  {
    traditional: "Paper documentation - Can be lost, falsified, or corrupted",
    smart: "Immutable blockchain records - Permanent, tamper-proof audit trails",
    category: "Record Keeping"
  },
  {
    traditional: "Human error tolerance - Procedures can be skipped or forgotten", 
    smart: "SmartContract enforcement - Impossible to bypass required steps",
    category: "Process Control"
  },
  {
    traditional: "Reactive compliance - Fix problems after they're found",
    smart: "Proactive prevention - System blocks non-compliant actions",
    category: "Risk Management"
  }
]

export default function BusinessImpact() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Business Impact & Achievements</h1>
        <p className="text-xl text-muted-foreground">Revolutionary Results in Enterprise Technology</p>
      </div>

      {/* World's First Achievements */}
      <Card className="p-8 bg-gradient-to-br from-primary/10 to-chart-4/10">
        <div className="flex items-center gap-3 mb-6">
          <Trophy className="w-8 h-8 text-primary" />
          <h2 className="text-2xl font-bold">World's First Achievements</h2>
        </div>
        <div className="space-y-4">
          {achievements.map((achievement, index) => (
            <div key={index} className="flex items-start gap-3" data-testid={`achievement-${index}`}>
              <CheckCircle className="w-6 h-6 text-chart-2 mt-0.5 flex-shrink-0" />
              <span className="text-lg">{achievement}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Business Value Proposition */}
      <div>
        <h2 className="text-2xl font-bold mb-6 text-center">Business Value Proposition</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((advantage, index) => (
            <Card key={index} className="p-6 hover-elevate" data-testid={`advantage-${index}`}>
              <div className="flex items-center gap-3 mb-4">
                <advantage.icon className={`w-8 h-8 ${advantage.color}`} />
                <h3 className="text-lg font-bold">{advantage.title}</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                {advantage.description}
              </p>
            </Card>
          ))}
        </div>
      </div>

      {/* SMART vs Traditional Systems */}
      <Card className="p-8">
        <h2 className="text-2xl font-bold mb-6 text-center">SMART vs Traditional Quality Frameworks</h2>
        <div className="space-y-6">
          {vsTraditional.map((comparison, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 rounded-lg bg-muted/30">
              <div>
                <Badge variant="destructive" className="mb-3">Traditional Limitation</Badge>
                <p className="text-sm text-muted-foreground">{comparison.traditional}</p>
              </div>
              <div>
                <Badge variant="default" className="mb-3">SMART Solution</Badge>
                <p className="text-sm font-medium">{comparison.smart}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Quantum Leap Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="p-6 bg-chart-2/5">
          <h3 className="text-lg font-bold mb-4 text-chart-2">Operational Excellence</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-chart-2" />
              Zero runtime interference audit logging
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-chart-2" />
              100% operational transparency
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-chart-2" />
              Voice-accessible intelligence
            </li>
          </ul>
        </Card>
        
        <Card className="p-6 bg-destructive/5">
          <h3 className="text-lg font-bold mb-4 text-destructive">Risk Elimination</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-destructive" />
              Impossible compliance violations
            </li>
            <li className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-destructive" />
              Unbreakable audit trails
            </li>
            <li className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-destructive" />
              Tamper-proof operational records
            </li>
          </ul>
        </Card>
        
        <Card className="p-6 bg-primary/5">
          <h3 className="text-lg font-bold mb-4 text-primary">Strategic Advantages</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              Revolutionary two-tier architecture
            </li>
            <li className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              Future-proof distributed design
            </li>
            <li className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              Regulatory compliance immunity
            </li>
          </ul>
        </Card>
      </div>
    </div>
  )
}