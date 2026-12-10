import React, { useRef, useEffect, useState } from 'react'

interface AutoFitTextProps {
  html: string
  className?: string
  minScale?: number
}

/**
 * AutoFitText — dynamically scales text/KaTeX content to fit within container width.
 * Measures unconstrained KaTeX blocks (.katex-html / .katex-display) and centers
 * math via data-center-math="true" so standalone formulas stay balanced on mobile.
 */
export const AutoFitText: React.FC<AutoFitTextProps> = ({
  html,
  className,
  minScale = 0.15,
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState<number>(1)

  useEffect(() => {
    const updateScale = () => {
      if (containerRef.current && contentRef.current) {
        const containerWidth = containerRef.current.clientWidth
        if (containerWidth <= 0) return

        // Measure unconstrained content width including KaTeX display blocks
        const katexEl = contentRef.current.querySelector('.katex-html') as HTMLElement | null
        const katexDisplay = contentRef.current.querySelector('.katex-display') as HTMLElement | null
        const rawScrollWidth = contentRef.current.scrollWidth
        const katexWidth = Math.max(
          katexEl ? (katexEl.scrollWidth || katexEl.offsetWidth) : 0,
          katexDisplay ? katexDisplay.scrollWidth : 0
        )
        const naturalWidth = Math.max(rawScrollWidth, katexWidth)

        if (naturalWidth > containerWidth) {
          // Add 5-8% margin so equations do not touch the card edges.
          const calculatedScale = (containerWidth * 0.93) / naturalWidth
          setScale(Math.min(1, Math.max(calculatedScale, minScale)))
        } else {
          setScale(1)
        }
      }
    }

    updateScale()

    const resizeObserver = new ResizeObserver(updateScale)
    if (containerRef.current) resizeObserver.observe(containerRef.current)
    if (contentRef.current) resizeObserver.observe(contentRef.current)

    window.addEventListener('resize', updateScale)
    window.addEventListener('orientationchange', updateScale)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', updateScale)
      window.removeEventListener('orientationchange', updateScale)
    }
  }, [html, minScale])

  return (
    <div
      ref={containerRef}
      className="w-full max-w-full flex justify-center items-center overflow-hidden text-center"
      data-center-math="true"
    >
      <div
        ref={contentRef}
        className={`${className || ''} text-center`}
        data-center-math="true"
        style={{
          transform: scale < 1 ? `scale(${scale})` : 'none',
          transformOrigin: 'center center',
          width: scale < 1 ? `${Math.round(100 / scale)}%` : '100%',
          maxWidth: scale < 1 ? `${Math.round(100 / scale)}%` : '100%',
          textAlign: 'center',
          wordBreak: 'break-word',
          transition: 'transform 0.15s ease-out',
        }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}

export default AutoFitText
