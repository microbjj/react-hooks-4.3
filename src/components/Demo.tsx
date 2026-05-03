import { useHover } from '../hooks/useHover.tsx'

export function Demo() {
    const { hovered, ref } = useHover()

    return <div ref={ref}>{hovered ? 'На меня навели мышку' : 'Наведи мышкой на меня'}</div>
}
