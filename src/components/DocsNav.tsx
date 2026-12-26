import {
  ArrowUpRightIcon,
  BookOpenIcon,
  CaretDownIcon,
  CubeIcon,
  EyeIcon,
  FolderIcon,
  GearIcon,
  GlobeIcon,
  type Icon,
  InfoIcon,
  KeyIcon,
  LightningIcon,
  LockIcon,
  QuestionIcon,
  RocketIcon,
  ShieldCheckIcon,
  WrenchIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import type { NavGroup, NavNode } from '@/lib/docs'

/** Map the `icon` value (page frontmatter or `meta.json`) to a Phosphor icon. Add more here as needed. */
export const docIcons: Record<string, Icon> = {
  BookOpen: BookOpenIcon,
  Cube: CubeIcon,
  Eye: EyeIcon,
  Folder: FolderIcon,
  Gear: GearIcon,
  Globe: GlobeIcon,
  Info: InfoIcon,
  Key: KeyIcon,
  Lightning: LightningIcon,
  Lock: LockIcon,
  Question: QuestionIcon,
  Rocket: RocketIcon,
  ShieldCheck: ShieldCheckIcon,
  Wrench: WrenchIcon,
}

const row = (touch?: boolean) =>
  cn(
    'flex w-full items-center gap-2.5 rounded-md px-2 text-start text-sm text-muted-foreground transition-colors outline-none hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50',
    touch ? 'min-h-12 px-3 text-[15px]' : 'py-1.5',
  )

function NodeIcon({ name, active }: { name?: string; active?: boolean }) {
  // Icons only appear when set (frontmatter `icon` or `meta.json`), so mixed lists stay tidy.
  const Component = name && docIcons[name]
  return Component ? (
    <Component className="size-4 shrink-0" weight={active ? 'fill' : 'regular'} aria-hidden />
  ) : null
}

interface NodesProps {
  nodes: NavNode[]
  /** Larger rows for the mobile drawer. */
  touch?: boolean
  depth?: number
}

/** Recursive renderer for a `meta.json` tree: pages, collapsible folders, separators and links. */
export function NavNodes({ nodes, touch, depth = 0 }: NodesProps) {
  return (
    <ul className="grid gap-0.5">
      {nodes.map((node, i) => {
        switch (node.type) {
          case 'page':
            return (
              <li key={node.href}>
                <a
                  href={node.href}
                  aria-current={node.active ? 'page' : undefined}
                  className={cn(
                    row(touch),
                    node.active &&
                      'bg-sidebar-accent font-medium text-sidebar-primary hover:text-sidebar-primary',
                  )}
                >
                  <NodeIcon name={node.icon} active={node.active} />
                  <span className="min-w-0 flex-1 line-clamp-1">{node.title}</span>
                </a>
              </li>
            )
          case 'link':
            return (
              <li key={`${node.href}-${node.title}`}>
                <a
                  href={node.href}
                  target={node.external ? '_blank' : undefined}
                  rel={node.external ? 'noopener noreferrer' : undefined}
                  className={row(touch)}
                >
                  <NodeIcon name={node.icon} />
                  <span className="min-w-0 flex-1 line-clamp-1">{node.title}</span>
                  {node.external && <ArrowUpRightIcon className="size-3.5 shrink-0" aria-hidden />}
                </a>
              </li>
            )
          case 'separator':
            return node.title ? (
              <li
                // biome-ignore lint/suspicious/noArrayIndexKey: separators have no identity and the list is static
                key={`sep-${i}`}
                role="presentation"
                className="px-2 pt-4 pb-1 text-xs font-semibold text-foreground uppercase"
              >
                {node.title}
              </li>
            ) : (
              // biome-ignore lint/suspicious/noArrayIndexKey: separators have no identity and the list is static
              <li key={`sep-${i}`} className="mx-2 my-2">
                <hr />
              </li>
            )
          case 'folder':
            if (!node.collapsible) {
              // Always-open labelled group, no toggle.
              return (
                <li key={node.id}>
                  <div className="flex items-center gap-2.5 px-2 pt-3 pb-1 text-sm font-semibold text-foreground">
                    <NodeIcon name={node.icon} />
                    {node.title}
                  </div>
                  <NavNodes nodes={node.children} touch={touch} depth={depth + 1} />
                </li>
              )
            }
            return (
              <li key={node.id}>
                <Collapsible defaultOpen={node.defaultOpen || node.active}>
                  <CollapsibleTrigger
                    className={cn(row(touch), 'font-medium', node.active && 'text-foreground')}
                  >
                    <NodeIcon name={node.icon} />
                    <span className="min-w-0 flex-1">{node.title}</span>
                    <CaretDownIcon className="nav-caret size-4 shrink-0" aria-hidden />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none">
                    <div className="ms-3 border-s ps-1.5 pt-0.5">
                      <NavNodes nodes={node.children} touch={touch} depth={depth + 1} />
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              </li>
            )
          default:
            return null
        }
      })}
    </ul>
  )
}

export function DocsNav({
  groups,
  label,
  className,
}: {
  groups: NavGroup[]
  label: string
  className?: string
}) {
  return (
    <nav aria-label={label} className={cn('grid gap-6', className)}>
      {groups.map((group) => (
        <div key={group.id} className="grid gap-1">
          <h2 className="px-2 pb-1 text-sm font-semibold text-sidebar-foreground">{group.label}</h2>
          <NavNodes nodes={group.items} />
        </div>
      ))}
    </nav>
  )
}
