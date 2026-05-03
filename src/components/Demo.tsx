import { useViewportSize } from '../hooks/useViewportSize.tsx'

export function Demo() {
    const { height, width } = useViewportSize()

    return (
        <>
            Width: {width}, height: {height}
        </>
    )
}
