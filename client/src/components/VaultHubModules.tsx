import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { UserCheck, Users, DollarSign, FileText } from "lucide-react"

const frameworkCategories = [
  {
    title: "Identity & Authentication",
    icon: UserCheck,
    color: "text-chart-3",
    frameworks: [
      {
        name: "SMART-ID",
        purpose: "Dual identity system (Tech + Human)",
        innovation: "Blockchain-verified identity for every person and system"
      },
      {
        name: "SMART-TokenAccessLayer",
        purpose: "Comprehensive multi-token governance", 
        innovation: "Token ecosystem with cryptographic verification and competency validation"
      }
    ]
  },
  {
    title: "People & Client Operations",
    icon: Users,
    color: "text-primary",
    frameworks: [
      {
        name: "SMART-ClientManager",
        purpose: "Operations-rooted CRM/CSM",
        innovation: "Client metadata governance, PO intake to ClientSmartPO conversion, and contract lifecycle tracking with billing integration"
      },
      {
        name: "SMART-PeopleOps", 
        purpose: "HR infrastructure management",
        innovation: "Smart contract employment terms and automated compliance"
      }
    ]
  },
  {
    title: "Financial & Policy Management",
    icon: DollarSign, 
    color: "text-chart-4",
    frameworks: [
      {
        name: "SMART-Pay",
        purpose: "Logic-based payment automation",
        innovation: "Intelligent financial engine for payroll, project funding, and billing with blockchain-verified transactions"
      },
      {
        name: "SMART-PolicyRepository",
        purpose: "Dual-node policy management",
        innovation: "Source of truth for operational rules with cryptographically signed, version-controlled policy enforcement"
      }
    ]
  }
]

export default function VaultHubModules() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Vault Hub Modules</h1>
        <p className="text-xl text-muted-foreground">Secure Data & Identity Management Layer - 6 Frameworks</p>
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
                  data-testid={`vault-framework-${categoryIndex}-${frameworkIndex}`}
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 bg-chart-3/5">
          <div className="flex items-center gap-3 mb-4">
            <UserCheck className="w-8 h-8 text-chart-3" />
            <h3 className="text-lg font-bold">Identity Security</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Blockchain-verified identity system with comprehensive token governance and cryptographic validation.
          </p>
        </Card>
        
        <Card className="p-6 bg-primary/5">
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-8 h-8 text-primary" />
            <h3 className="text-lg font-bold">Operations Management</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Advanced CRM/CSM and HR systems with smart contract automation and integrated compliance tracking.
          </p>
        </Card>
        
        <Card className="p-6 bg-chart-4/5">
          <div className="flex items-center gap-3 mb-4">
            <DollarSign className="w-8 h-8 text-chart-4" />
            <h3 className="text-lg font-bold">Financial Control</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Intelligent payment automation and cryptographically signed policy enforcement for complete financial governance.
          </p>
        </Card>
      </div>
    </div>
  )
}