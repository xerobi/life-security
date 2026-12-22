import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"

interface LinkItem {
    label: string
    href: string
    active?: boolean
}

interface Props {
    label: string
    links: LinkItem[]
}

export function PrimaryNav({ label, links }: Props) {
    return (
        <NavigationMenu aria-label={label} className="ms-4 hidden lg:flex">
            <NavigationMenuList className="gap-1">
                {links.map((l) => (
                    <NavigationMenuItem key={l.href}>
                        <NavigationMenuLink
                            href={l.href}
                            aria-current={l.active ? "page" : undefined}
                            className={cn(
                                "text-muted-foreground",
                                l.active && "text-foreground",
                            )}
                        >
                            {l.label}
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                ))}
            </NavigationMenuList>
        </NavigationMenu>
    )
}