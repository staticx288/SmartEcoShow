import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Radio, Eye } from "lucide-react"

const frameworkCategories = [
  {
    title: "Security & Enforcement",
    icon: Shield,
    color: "text-destructive",
    frameworks: [
      {
        name: "SMART-Gatekeeper",
        purpose: "Node-level verification & queue management",
        innovation: "Digital gatekeeper ensuring only valid jobs, certified personnel, and properly configured stations execute operations"
      },
      {
        name: "SMART-Sentinel",
        purpose: "Outbound data verification guardian", 
        innovation: "Final gatekeeper ensuring no unverified test data ever leaves a node - validates all approvals before sync"
      },
      {
        name: "SMART-Compliance",
        purpose: "Real-time rule enforcement architecture",
        innovation: "Dual-layer system with mandatory node-level enforcement blocking non-compliant actions and centralized policy distribution - live logic enforcement at machine edge"
      },
      {
        name: "SMART-Standards",
        purpose: "Zero-tolerance standards enforcement",
        innovation: "Real-time validation preventing non-compliant work with node-level enforcement and centralized standards governance - no approval equals no test execution"
      }
    ]
  },
  {
    title: "Communication & Vision",
    icon: Radio,
    color: "text-chart-2",
    frameworks: [
      {
        name: "SMART-Broadcast",
        purpose: "Immutable operational signaling",
        innovation: "Ledger-anchored operational black box recorder - every broadcast timestamped, SMART-ID signed, and written to blockchain for audit compliance"
      },
      {
        name: "SMART-Handoff",
        purpose: "Deliberate data transition management",
        innovation: "Dual-direction transfer mechanism that only moves completed, validated data between nodes"
      },
      {
        name: "SMART-Vision", 
        purpose: "Visual verification and inspection",
        innovation: "QR-driven SmartPO retrieval with AI-powered inbound part validation and node-level test verification using mounted cameras"
      }
    ]
  }
]

export default function NodeModules() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Node Modules</h1>
        <p className="text-xl text-muted-foreground">Autonomous Station-Level Operations Layer - 7 Frameworks</p>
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
                  data-testid={`node-framework-${categoryIndex}-${frameworkIndex}`}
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
        <Card className="p-6 bg-destructive/5">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-8 h-8 text-destructive" />
            <h3 className="text-xl font-bold">Zero-Tolerance Enforcement</h3>
          </div>
          <p className="text-muted-foreground mb-4">
            Four-layer security and compliance system ensuring only validated operations proceed at the machine edge.
          </p>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-destructive"></div>
              Digital gatekeeper validation
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-destructive"></div>
              Outbound data verification
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-destructive"></div>
              Real-time compliance blocking
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-destructive"></div>
              Standards enforcement gates
            </li>
          </ul>
        </Card>
        
        <Card className="p-6 bg-chart-2/5">
          <div className="flex items-center gap-3 mb-4">
            <Eye className="w-8 h-8 text-chart-2" />
            <h3 className="text-xl font-bold">Intelligent Communication</h3>
          </div>
          <p className="text-muted-foreground mb-4">
            Advanced communication and vision systems providing immutable operational records and AI-powered validation.
          </p>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-chart-2"></div>
              Blockchain-anchored broadcasts
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-chart-2"></div>
              Validated data transitions
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-chart-2"></div>
              QR-driven verification
            </li>
          </ul>
        </Card>
      </div>
    </div>
  )
}