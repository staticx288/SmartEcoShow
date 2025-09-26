import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, FileText, Database, Lock } from "lucide-react"

const coreElements = [
  {
    name: "Modules",
    nickname: "Enforcers", 
    role: "Enforce SmartContract logic locally",
    philosophy: "Code is law. No deviation. Rules get executed exactly as defined.",
    icon: Shield,
    color: "text-primary"
  },
  {
    name: "SmartContracts",
    nickname: "Governors",
    role: "Define operational rules and parameters", 
    philosophy: "The law itself. Flexible, modular, updatable.",
    icon: FileText,
    color: "text-chart-2"
  },
  {
    name: "Ledger", 
    nickname: "Custodian",
    role: "Record every action immutably and permanently",
    philosophy: "Immutable witness to everything that happens. Can't be altered.",
    icon: Database,
    color: "text-chart-3"
  },
  {
    name: "Access",
    nickname: "Guardian", 
    role: "Control permissions, identity, and token auth",
    philosophy: "Gate to the entire system. If you're not permitted, you don't even get to ask.",
    icon: Lock,
    color: "text-chart-4"
  }
]

export default function CoreIdentitySet() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">SMART Core Identity Set</h1>
        <p className="text-xl text-muted-foreground">Blockchain for Business - The Four Pillars of Autonomous Operations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {coreElements.map((element, index) => (
          <Card key={index} className="p-6 hover-elevate" data-testid={`card-core-element-${index}`}>
            <div className="flex items-start gap-4">
              <div className={`${element.color} mt-1`}>
                <element.icon className="w-8 h-8" />
              </div>
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="text-xl font-bold">{element.name}</h3>
                  <Badge variant="outline" className={element.color}>
                    {element.nickname}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {element.role}
                </p>
                <div className="p-3 rounded-md bg-muted/50">
                  <p className="text-sm font-medium">
                    {element.philosophy}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-8 bg-gradient-to-br from-primary/5 to-chart-4/5">
        <div className="text-center space-y-4">
          <h3 className="text-2xl font-bold">Strategic Foundation</h3>
          <blockquote className="text-lg font-medium italic border-l-4 border-primary pl-6">
            "The SMART System is run by Governors, guarded by Guardians, enforced by Enforcers, and witnessed by the Custodian."
          </blockquote>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            This is <strong>blockchain for business</strong> - not speculation, but <strong>operational excellence through cryptographic governance</strong>.
          </p>
        </div>
      </Card>
    </div>
  )
}