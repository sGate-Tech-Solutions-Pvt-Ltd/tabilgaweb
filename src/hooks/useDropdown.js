import { useEffect, useRef, useState } from 'react'

// Mouse opens on hover; touch and keyboard toggle on click.
// An outside tap or the Escape key closes it.
function useDropdown() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event) => {
      if (!ref.current?.contains(event.target)) setOpen(false)
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  const handleHover = (event) => {
    if (event.pointerType === 'mouse') setOpen(event.type === 'pointerenter')
  }
  const handleClick = (event) => {
    const isMouse = event.nativeEvent.pointerType === 'mouse'
    setOpen((current) => isMouse || !current)
  }

  const close = () => setOpen(false)

  return { open, ref, handleHover, handleClick, close }
}

export default useDropdown
