import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Link2, Search, BarChart3, RefreshCw } from "lucide-react"

const frameworkCategories = [
  {
    title: "Blockchain Core Infrastructure",
    icon: Link2,
    color: "text-primary",
    frameworks: [
      {
        name: "SMART-Ledger",
        purpose: "Distributed cryptographic memory system",
        innovation: "Modular distributed ledger where every module maintains independent hash-linked chains - no single point of failure with complete audit traceability across all operations"
      },
      {
        name: "SMART-SmartContracts",
        purpose: "Self-executing business logic automation",
        innovation: "Zero-configuration contracts with embedded training/safety validation, distributed logging architecture, and anti-tampering design requiring compromise of all nodes simultaneously"
      }
    ]
  },
  {
    title: "Oversight & Intelligence",
    icon: Search,
    color: "text-chart-2",
    frameworks: [
      {
        name: "SMART-Audit",
        purpose: "Two-tier immutable oversight system",
        innovation: "Node-level AuditLogger with passive event hashing and enterprise AuditCentral for AI-driven pattern detection - zero runtime interference with total trust scoring"
      },
      {
        name: "SMART-Query",
        purpose: "Voice-accessible operational intelligence", 
        innovation: "Dual-tier query engine with node-specific and business-level contexts - plain-speech voice interaction with offline emergency lookup and immutable query tracking"
      }
    ]
  },
  {
    title: "User Experience & Interface",
    icon: BarChart3,
    color: "text-chart-3",
    frameworks: [
      {
        name: "SMART-Dashboards",
        purpose: "Dynamic operational interface layer",
        innovation: "SmartPO-driven adaptive dashboards with real-time compliance enforcement - auto-generates test interfaces, hides functions until pre-checks complete, and provides multi-audience visibility"
      }
    ]
  },
  {
    title: "Data Management", 
    icon: RefreshCw,
    color: "text-chart-4",
    frameworks: [
      {
        name: "SMART-Sync",
        purpose: "Cross-system synchronization engine",
        innovation: "Dual-direction transfer mechanism ensuring data consistency across all modules"
      }
    ]
  }
]

export default function UniversalModules() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Universal Modules</h1>
        <p className="text-xl text-muted-foreground">Cross-Cutting Blockchain Services Layer - 6 Frameworks</p>
      </div>

      <div className="space-y-8">
        {frameworkCategories.map((category, categoryIndex) => (
          <Card key={categoryIndex} className="p-6 hover-elevate">
            <div className="flex items-center gap-3 mb-6">
              <category.icon className={`w-8 h-8 ${category.color}`} />
              <h2 className="text-2xl font-bold">{category.title}</h2>
              <Badge variant="outline" className="ml-auto">
                {category.frameworks.length} {category.frameworks.length === 1 ? 'Framework' : 'Frameworks'}
              </Badge>
            </div>
            
            <div className="grid grid-cols-1 gap-4">
              {category.frameworks.map((framework, frameworkIndex) => (
                <div 
                  key={frameworkIndex}
                  className="p-4 rounded-lg bg-muted/30 hover-elevate"
                  data-testid={`universal-framework-${categoryIndex}-${frameworkIndex}`}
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 bg-primary/5">
          <div className="flex items-center gap-2 mb-3">
            <Link2 className="w-6 h-6 text-primary" />
            <h3 className="font-bold">Blockchain Core</h3>
          </div>
          <div className="text-2xl font-bold text-primary mb-1" data-testid="text-blockchain-frameworks">2</div>
          <div className="text-xs text-muted-foreground">Infrastructure Frameworks</div>
        </Card>
        
        <Card className="p-4 bg-chart-2/5">
          <div className="flex items-center gap-2 mb-3">
            <Search className="w-6 h-6 text-chart-2" />
            <h3 className="font-bold">Intelligence</h3>
          </div>
          <div className="text-2xl font-bold text-chart-2 mb-1" data-testid="text-intelligence-frameworks">2</div>
          <div className="text-xs text-muted-foreground">Oversight Frameworks</div>
        </Card>
        
        <Card className="p-4 bg-chart-3/5">
          <div className="flex items-center gap-2 mb-3">
            <BarChart3 className="w-6 h-6 text-chart-3" />
            <h3 className="font-bold">Experience</h3>
          </div>
          <div className="text-2xl font-bold text-chart-3 mb-1" data-testid="text-interface-frameworks">1</div>
          <div className="text-xs text-muted-foreground">Interface Framework</div>
        </Card>
        
        <Card className="p-4 bg-chart-4/5">
          <div className="flex items-center gap-2 mb-3">
            <RefreshCw className="w-6 h-6 text-chart-4" />
            <h3 className="font-bold">Data Sync</h3>
          </div>
          <div className="text-2xl font-bold text-chart-4 mb-1" data-testid="text-sync-frameworks">1</div>
          <div className="text-xs text-muted-foreground">Management Framework</div>
        </Card>
      </div>
    </div>
  )
}