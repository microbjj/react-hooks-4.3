import { useCallback, useState } from 'react'
import { useWindowEvent } from './useWindowEvent.tsx'

export function useViewportSize() {
    const [size, setSize] = useState({
        height: window.innerHeight,
        width: window.innerWidth,
    })

    const handleResize = useCallback(() => {
        setSize({
            height: window.innerHeight,
            width: window.innerWidth,
        })
    }, [])

    useWindowEvent('resize', handleResize)

    return size
}
