import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Package, Wrench, FolderOpen, ShieldCheck } from "lucide-react"

const frameworkCategories = [
  {
    title: "Asset Management",
    icon: Package,
    color: "text-chart-2",
    frameworks: [
      {
        name: "SMART-Inventory",
        purpose: "Distributed inventory coordination",
        innovation: "Two-tier system with node-level stock management and central procurement engine - intelligent replenishment with predictive part ordering and audit-compliant tracking"
      },
      {
        name: "SMART-Maintenance",
        purpose: "Distributed maintenance coordination", 
        innovation: "Two-tier uptime system with embedded node-level agents handling diagnostics and central MaintenanceHub orchestrating predictive scheduling and ledger-anchored compliance"
      }
    ]
  },
  {
    title: "Operations Management", 
    icon: FolderOpen,
    color: "text-chart-3",
    frameworks: [
      {
        name: "SMART-Projects",
        purpose: "Project lifecycle management",
        innovation: "Immutable project tracking with milestone verification"
      },
      {
        name: "SMART-Safety",
        purpose: "Node-enforced safety protocols",
        innovation: "Dual-layer safety system with mandatory node-level enforcement and centralized intelligence"
      }
    ]
  }
]

export default function FloorHubModules() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Floor Hub Modules</h1>
        <p className="text-xl text-muted-foreground">Direct Manufacturing & Operations Layer - 4 Frameworks</p>
      </div>

      <div className="space-y-8">
        {frameworkCategories.map((category, categoryIndex) => (
          <Card key={categoryIndex} className="p-6 hover-elevate">
            <div className="flex items-center gap-3 mb-6">
              <category.icon className={`w-8 h-8 ${category.color}`} />
              <h2 className="text-2xl font-bold">{category.title}</h2>
              <Badge variant="outline" className="ml-auto">
                {category.frameworks.length} Frameworks
              </Badge>
            </div>
            
            <div className="grid grid-cols-1 gap-4">
              {category.frameworks.map((framework, frameworkIndex) => (
                <div 
                  key={frameworkIndex}
                  className="p-4 rounded-lg bg-muted/30 hover-elevate"
                  data-testid={`floor-framework-${categoryIndex}-${frameworkIndex}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-2">{framework.name}</h3>
                      <p className="text-muted-foreground mb-3">{framework.purpose}</p>
                      <div className="p-3 bg-background rounded-md">
                        <p className="text-sm"><strong>Key Innovation:</strong> {framework.innovation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 bg-chart-2/5">
          <div className="flex items-center gap-3 mb-4">
            <Package className="w-8 h-8 text-chart-2" />
            <h3 className="text-xl font-bold">Smart Asset Management</h3>
          </div>
          <p className="text-muted-foreground">
            Two-tier systems enabling distributed coordination with node-level intelligence and centralized orchestration for inventory and maintenance operations.
          </p>
        </Card>
        
        <Card className="p-6 bg-chart-3/5">
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck className="w-8 h-8 text-chart-3" />
            <h3 className="text-xl font-bold">Operations Excellence</h3>
          </div>
          <p className="text-muted-foreground">
            Immutable project tracking and mandatory safety enforcement ensuring operational compliance at every level of the manufacturing process.
          </p>
        </Card>
      </div>
    </div>
  )
}