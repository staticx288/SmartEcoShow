import PresentationNavigation from '../PresentationNavigation'
import { useState } from 'react'

export default function PresentationNavigationExample() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPresenting, setIsPresenting] = useState(false)
  
  return (
    <PresentationNavigation
      currentSlide={currentSlide}
      totalSlides={10}
      onSlideChange={(slide) => {
        setCurrentSlide(slide)
        console.log('Navigate to slide:', slide)
      }}
      isPresenting={isPresenting}
      onTogglePresenting={() => {
        setIsPresenting(!isPresenting)
        console.log('Toggle presenting:', !isPresenting)
      }}
    />
  )
}