import { icons, type IconName } from './data'

export type { IconName, IconData } from './data'
export { icons } from './data'

export interface IconProps {
    name: IconName
    size?: number
    color?: string
    className?: string
}

export function Icon({ name, size = 24, color = 'currentColor', className }: IconProps) {
    const icon = icons[name]

    return (
        <svg
            viewBox={`0 0 ${icon.width} ${icon.height}`}
            width={size}
            height={size}
            className={className}
            style={{ color }}
            aria-hidden="true"
        >
            <g
                fill="none"
                stroke="currentColor"
                strokeWidth={0}
                strokeLinecap="round"
                strokeLinejoin="round"
                dangerouslySetInnerHTML={{ __html: icon.body }}
            />
        </svg>
    )
}
