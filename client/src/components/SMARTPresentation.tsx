import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Moon, Sun, ChevronLeft, ChevronRight, Maximize, Minimize } from "lucide-react"

// Import all slide components
import PresentationNavigation from "./PresentationNavigation"
import ExecutiveSummary from "./ExecutiveSummary"
import CoreIdentitySet from "./CoreIdentitySet"
import ArchitectureOverview from "./ArchitectureOverview"
import BusinessHubModules from "./BusinessHubModules"
import FloorHubModules from "./FloorHubModules"
import VaultHubModules from "./VaultHubModules"
import NodeModules from "./NodeModules"
import UniversalModules from "./UniversalModules"
import RevolutionaryFeatures from "./RevolutionaryFeatures"
import BusinessImpact from "./BusinessImpact"

const slides = [
  { component: ExecutiveSummary, title: "Executive Summary", id: "executive-summary" },
  { component: CoreIdentitySet, title: "Core Identity Set", id: "core-identity" },
  { component: ArchitectureOverview, title: "System Architecture", id: "architecture" },
  { component: BusinessHubModules, title: "Business Hub Modules", id: "business-hub" },
  { component: FloorHubModules, title: "Floor Hub Modules", id: "floor-hub" },
  { component: VaultHubModules, title: "Vault Hub Modules", id: "vault-hub" },
  { component: NodeModules, title: "Node Modules", id: "node-modules" },
  { component: UniversalModules, title: "Universal Modules", id: "universal-modules" },
  { component: RevolutionaryFeatures, title: "Revolutionary Features", id: "features" },
  { component: BusinessImpact, title: "Business Impact", id: "impact" }
]

export default function SMARTPresentation() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPresenting, setIsPresenting] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const CurrentSlideComponent = slides[currentSlide].component

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
    document.documentElement.classList.toggle('dark')
    console.log('Toggle dark mode:', !isDarkMode)
  }

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
    console.log('Toggle fullscreen:', !isFullscreen)
  }

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
      console.log('Next slide:', currentSlide + 1)
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1)
      console.log('Previous slide:', currentSlide - 1)
    }
  }

  if (isPresenting || isFullscreen) {
    return (
      <div className="min-h-screen bg-background relative">
        {/* Presentation Header */}
        <div className="absolute top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="font-mono">
                {currentSlide + 1} / {slides.length}
              </Badge>
              <h1 className="text-lg font-semibold">{slides[currentSlide].title}</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button size="icon" variant="ghost" onClick={prevSlide} disabled={currentSlide === 0} data-testid="button-prev-presentation">
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="ghost" onClick={nextSlide} disabled={currentSlide === slides.length - 1} data-testid="button-next-presentation">
                <ChevronRight className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="ghost" onClick={toggleDarkMode} data-testid="button-theme-toggle">
                {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>
              <Button size="icon" variant="ghost" onClick={toggleFullscreen} data-testid="button-exit-fullscreen">
                <Minimize className="w-4 h-4" />
              </Button>
              <Button variant="outline" onClick={() => setIsPresenting(false)} data-testid="button-exit-presentation">
                Exit
              </Button>
            </div>
          </div>
        </div>

        {/* Presentation Content */}
        <div className="pt-20 p-8">
          <div className="max-w-7xl mx-auto">
            <CurrentSlideComponent />
          </div>
        </div>

        {/* Navigation Footer */}
        <div className="absolute bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t p-4">
          <div className="flex justify-center gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  currentSlide === index ? 'bg-primary' : 'bg-muted-foreground/30'
                }`}
                data-testid={`dot-slide-${index}`}
              />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="flex gap-6 p-6">
        {/* Navigation Sidebar */}
        <div className="flex-shrink-0">
          <PresentationNavigation
            currentSlide={currentSlide}
            totalSlides={slides.length}
            onSlideChange={setCurrentSlide}
            isPresenting={isPresenting}
            onTogglePresenting={() => setIsPresenting(!isPresenting)}
          />
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Header Controls */}
          <Card className="p-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h1 className="text-2xl font-bold">SMART Business Ecosystem</h1>
                <Badge variant="outline" className="text-sm">
                  Slide {currentSlide + 1} of {slides.length}
                </Badge>
              </div>
              <div className="flex items-center gap-2">
                <Button size="icon" variant="ghost" onClick={toggleDarkMode} data-testid="button-theme-toggle-main">
                  {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </Button>
                <Button size="icon" variant="ghost" onClick={toggleFullscreen} data-testid="button-fullscreen">
                  <Maximize className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>

          {/* Slide Content */}
          <Card className="p-8">
            <CurrentSlideComponent />
          </Card>

          {/* Navigation Controls */}
          <Card className="p-4 mt-6">
            <div className="flex items-center justify-between">
              <Button 
                variant="outline" 
                onClick={prevSlide} 
                disabled={currentSlide === 0}
                data-testid="button-previous-main"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>{slides[currentSlide].title}</span>
              </div>
              
              <Button 
                variant="outline" 
                onClick={nextSlide} 
                disabled={currentSlide === slides.length - 1}
                data-testid="button-next-main"
              >
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}