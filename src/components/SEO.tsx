import { useEffect } from 'react'

interface SEOProps {
  title?: string
  description?: string
  keywords?: string
}

export default function SEO({ 
  title = 'Snake Game - Classic Arcade Game Online | Play Free',
  description = 'Play the classic Snake game online for free. Control the snake, eat food, grow longer, and challenge yourself to beat your high score. Clean, modern design with responsive controls.',
  keywords = 'snake game, classic game, arcade game, online game, free game, browser game, retro game'
}: SEOProps) {
  useEffect(() => {
    // Update document title
    document.title = title

    // Update or create meta tags
    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name'
      let element = document.querySelector(`meta[${attribute}="${name}"]`)
      
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, name)
        document.head.appendChild(element)
      }
      
      element.setAttribute('content', content)
    }

    updateMetaTag('description', description)
    updateMetaTag('keywords', keywords)
    updateMetaTag('og:title', title, true)
    updateMetaTag('og:description', description, true)
    updateMetaTag('twitter:title', title)
    updateMetaTag('twitter:description', description)
  }, [title, description, keywords])

  return null
}
