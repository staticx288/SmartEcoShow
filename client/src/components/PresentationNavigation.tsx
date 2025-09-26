import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Play, Pause, Home } from "lucide-react"

interface NavigationProps {
  currentSlide: number
  totalSlides: number
  onSlideChange: (slide: number) => void
  isPresenting: boolean
  onTogglePresenting: () => void
}

const slideNames = [
  "Executive Summary",
  "Core Identity Set", 
  "System Architecture",
  "Business Hub Modules",
  "Floor Hub Modules",
  "Vault Hub Modules", 
  "Node Modules",
  "Universal Modules",
  "Revolutionary Features",
  "Business Impact"
]

export default function PresentationNavigation({ 
  currentSlide, 
  totalSlides, 
  onSlideChange, 
  isPresenting,
  onTogglePresenting 
}: NavigationProps) {
  return (
    <Card className="flex flex-col gap-4 p-4 min-w-[280px]">
      <div className="flex items-center gap-2 mb-4">
        <Home className="w-5 h-5 text-primary" />
        <h2 className="text-lg font-semibold">SMART Presentation</h2>
      </div>
      
      <div className="flex items-center justify-between">
        <Button 
          size="icon" 
          variant="outline"
          onClick={() => onSlideChange(Math.max(0, currentSlide - 1))}
          disabled={currentSlide === 0}
          data-testid="button-previous-slide"
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>
        
        <span className="text-sm text-muted-foreground" data-testid="text-slide-counter">
          {currentSlide + 1} / {totalSlides}
        </span>
        
        <Button 
          size="icon" 
          variant="outline"
          onClick={() => onSlideChange(Math.min(totalSlides - 1, currentSlide + 1))}
          disabled={currentSlide === totalSlides - 1}
          data-testid="button-next-slide"
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      <Button 
        variant={isPresenting ? "destructive" : "default"} 
        onClick={onTogglePresenting}
        className="w-full"
        data-testid="button-toggle-presenting"
      >
        {isPresenting ? (
          <>
            <Pause className="w-4 h-4 mr-2" />
            Stop Presenting
          </>
        ) : (
          <>
            <Play className="w-4 h-4 mr-2" />
            Start Presenting
          </>
        )}
      </Button>

      <div className="space-y-2">
        <h3 className="text-sm font-medium text-muted-foreground mb-2">Slides</h3>
        {slideNames.map((name, index) => (
          <Button
            key={index}
            variant={currentSlide === index ? "secondary" : "ghost"}
            className="w-full justify-start text-left h-auto py-2 px-3"
            onClick={() => onSlideChange(index)}
            data-testid={`button-slide-${index}`}
          >
            <div>
              <div className="text-xs text-muted-foreground">{index + 1}</div>
              <div className="text-sm">{name}</div>
            </div>
          </Button>
        ))}
      </div>
    </Card>
  )
}