import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Users, Shield, Globe } from "lucide-react"

const frameworkCategories = [
  {
    title: "Intelligence & Analytics",
    icon: Brain,
    color: "text-primary",
    frameworks: [
      {
        name: "SMART-AI Central",
        purpose: "Coordinated artificial intelligence system",
        innovation: "Central AI coordination with advisory-only decisions and transparent logging"
      },
      {
        name: "SMART-Growth", 
        purpose: "Business analytics optimization",
        innovation: "AI-driven growth insights with blockchain data integrity"
      },
      {
        name: "SMART-Feedback",
        purpose: "Enterprise-grade participatory feedback system", 
        innovation: "Multi-source feedback capture (clients, operators, devices, AI) with intelligent routing and SLA tracking"
      }
    ]
  },
  {
    title: "People & Learning Management",
    icon: Users,
    color: "text-chart-2", 
    frameworks: [
      {
        name: "SMART-CertifiedPeople",
        purpose: "Employee certification validation",
        innovation: "Cryptographic proof of skills and qualifications"
      },
      {
        name: "SMART-Education",
        purpose: "Unified learning & safety validation",
        innovation: "Token-based competency verification with real-time safety integration"
      }
    ]
  },
  {
    title: "Security & Quality",
    icon: Shield,
    color: "text-chart-3",
    frameworks: [
      {
        name: "SMART-Security", 
        purpose: "Enterprise-grade trust framework",
        innovation: "AI-driven threat detection with ledger-backed data integrity and autonomous node security"
      },
      {
        name: "SMART-QA",
        purpose: "Dual-layer quality enforcement",
        innovation: "Real-time quality validation at testing edge with centralized standards distribution and immutable quality tracking"
      }
    ]
  },
  {
    title: "External Integration",
    icon: Globe,
    color: "text-chart-4",
    frameworks: [
      {
        name: "SMART-API",
        purpose: "Contract-enforced integration gateway", 
        innovation: "Secure communication bridge with SmartContract-triggered automation"
      }
    ]
  }
]

export default function BusinessHubModules() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Business Hub Modules</h1>
        <p className="text-xl text-muted-foreground">Strategic Business Intelligence Layer - 8 Frameworks</p>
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
                  data-testid={`framework-${categoryIndex}-${frameworkIndex}`}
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

      <Card className="p-8 bg-primary/5">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Business Hub Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <div className="text-3xl font-bold text-primary mb-2" data-testid="text-intelligence-frameworks">3</div>
              <div className="text-sm text-muted-foreground">Intelligence & Analytics</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-chart-2 mb-2" data-testid="text-people-frameworks">2</div>
              <div className="text-sm text-muted-foreground">People & Learning</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-chart-3 mb-2" data-testid="text-security-frameworks">2</div>
              <div className="text-sm text-muted-foreground">Security & Quality</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-chart-4 mb-2" data-testid="text-integration-frameworks">1</div>
              <div className="text-sm text-muted-foreground">External Integration</div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}