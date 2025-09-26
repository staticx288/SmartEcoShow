import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, Factory, Vault, Cpu, Globe, Shield } from "lucide-react"

const hubs = [
  {
    name: "Business Hub Modules",
    description: "Strategic Business Intelligence", 
    frameworks: 8,
    icon: Building2,
    color: "bg-primary/10 border-primary/20 text-primary",
    badgeColor: "bg-primary text-primary-foreground"
  },
  {
    name: "Floor Hub Modules", 
    description: "Direct Manufacturing & Operations",
    frameworks: 4,
    icon: Factory,
    color: "bg-chart-2/10 border-chart-2/20 text-chart-2", 
    badgeColor: "bg-chart-2 text-white"
  },
  {
    name: "Vault Hub Modules",
    description: "Secure Data & Identity Management", 
    frameworks: 6,
    icon: Vault,
    color: "bg-chart-3/10 border-chart-3/20 text-chart-3",
    badgeColor: "bg-chart-3 text-white"
  },
  {
    name: "Node Modules",
    description: "Autonomous Station-Level Operations",
    frameworks: 7, 
    icon: Cpu,
    color: "bg-chart-4/10 border-chart-4/20 text-chart-4",
    badgeColor: "bg-chart-4 text-white"
  },
  {
    name: "Universal Modules", 
    description: "Cross-Cutting Blockchain Services",
    frameworks: 6,
    icon: Globe,
    color: "bg-chart-5/10 border-chart-5/20 text-chart-5",
    badgeColor: "bg-chart-5 text-white"
  }
]

export default function ArchitectureOverview() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">System Architecture Overview</h1>
        <p className="text-xl text-muted-foreground">Hub-Centric Distributed Framework Design</p>
      </div>

      {/* Architecture Diagram */}
      <div className="space-y-4">
        {hubs.map((hub, index) => (
          <Card 
            key={index} 
            className={`p-6 ${hub.color} hover-elevate transition-all duration-200`}
            data-testid={`card-hub-${index}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-white/10">
                  <hub.icon className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{hub.name}</h3>
                  <p className="text-sm opacity-80">{hub.description}</p>
                </div>
              </div>
              <div className="text-right">
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${hub.badgeColor} font-bold`}>
                  <span className="text-2xl" data-testid={`text-frameworks-${index}`}>{hub.frameworks}</span>
                  <span className="text-sm">Frameworks</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Summary Stats */}
      <Card className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-primary mb-2" data-testid="text-total-frameworks">31</div>
            <div className="text-muted-foreground">Total Frameworks</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-chart-2 mb-2" data-testid="text-total-hubs">5</div>
            <div className="text-muted-foreground">Hub Categories</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-chart-3 mb-2" data-testid="text-distributed-architecture">100%</div>
            <div className="text-muted-foreground">Distributed Architecture</div>
          </div>
        </div>
      </Card>

      {/* Key Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-primary" />
            Two-Tier Architecture
          </h3>
          <p className="text-muted-foreground">
            Node-level enforcement with centralized intelligence coordination. Embedded agents handle local operations while central systems orchestrate enterprise-wide oversight.
          </p>
        </Card>
        
        <Card className="p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Shield className="w-6 h-6 text-chart-2" />
            Distributed Resilience
          </h3>
          <p className="text-muted-foreground">
            Triple-hub architecture separating Floor operations from Business Intelligence from Vault storage. Offline operation capability with eventual consistency.
          </p>
        </Card>
      </div>
    </div>
  )
}