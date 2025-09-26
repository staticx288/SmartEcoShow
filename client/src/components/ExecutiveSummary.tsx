import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Shield, Cpu, Users } from "lucide-react"

export default function ExecutiveSummary() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12">
        <div className="flex justify-center mb-6">
          <Sparkles className="w-16 h-16 text-primary" />
        </div>
        <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-chart-4 bg-clip-text text-transparent">
          SMART Business Ecosystem
        </h1>
        <h2 className="text-2xl text-muted-foreground font-medium">
          The World's First Complete Blockchain-Operated Business Platform
        </h2>
        <p className="text-lg max-w-4xl mx-auto leading-relaxed">
          A revolutionary achievement in enterprise technology: the world's first complete business operating system built entirely on blockchain technology. With <strong>31 specialized frameworks</strong> organized across our hub-centric architecture, transforming how companies operate with complete transparency, automated compliance, and cryptographic verification.
        </p>
        <div className="pt-4">
          <Badge variant="outline" className="text-lg px-4 py-2">
            This isn't just software innovation - this is business history in the making.
          </Badge>
        </div>
      </div>

      {/* Key Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6 text-center hover-elevate">
          <div className="flex justify-center mb-3">
            <Cpu className="w-8 h-8 text-primary" />
          </div>
          <div className="text-3xl font-bold text-primary" data-testid="text-frameworks-count">31</div>
          <div className="text-sm text-muted-foreground">Specialized Frameworks</div>
        </Card>
        
        <Card className="p-6 text-center hover-elevate">
          <div className="flex justify-center mb-3">
            <Shield className="w-8 h-8 text-chart-2" />
          </div>
          <div className="text-3xl font-bold text-chart-2" data-testid="text-hubs-count">5</div>
          <div className="text-sm text-muted-foreground">Hub Categories</div>
        </Card>
        
        <Card className="p-6 text-center hover-elevate">
          <div className="flex justify-center mb-3">
            <Users className="w-8 h-8 text-chart-3" />
          </div>
          <div className="text-3xl font-bold text-chart-3" data-testid="text-operational-excellence">100%</div>
          <div className="text-sm text-muted-foreground">Operational Transparency</div>
        </Card>
        
        <Card className="p-6 text-center hover-elevate">
          <div className="flex justify-center mb-3">
            <Sparkles className="w-8 h-8 text-chart-4" />
          </div>
          <div className="text-3xl font-bold text-chart-4" data-testid="text-world-first">World's</div>
          <div className="text-sm text-muted-foreground">First Achievement</div>
        </Card>
      </div>

      {/* Innovation Highlights */}
      <Card className="p-8">
        <h3 className="text-2xl font-bold mb-6 text-center">Revolutionary Innovation</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Shield className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold">Cryptographic Verification</h4>
                <p className="text-sm text-muted-foreground">Complete transparency with mathematical proof of all business processes</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Cpu className="w-6 h-6 text-chart-2 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold">Automated Compliance</h4>
                <p className="text-sm text-muted-foreground">Real-time rule enforcement blocking non-compliant actions at machine edge</p>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Users className="w-6 h-6 text-chart-3 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold">Hub-Centric Architecture</h4>
                <p className="text-sm text-muted-foreground">Distributed framework design with node-level enforcement and centralized intelligence</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Sparkles className="w-6 h-6 text-chart-4 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold">Operational Excellence</h4>
                <p className="text-sm text-muted-foreground">Zero-configuration philosophy with immutable operational integrity</p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}