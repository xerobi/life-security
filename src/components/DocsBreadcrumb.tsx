import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { HouseIcon } from '@phosphor-icons/react'
import { Icon } from './icons';

export interface Crumb {
  label: string
  href?: string
}

export function DocsBreadcrumb({ crumbs, label }: { crumbs: Crumb[]; label: string }) {
  return (
    <Breadcrumb aria-label={label}>
      <BreadcrumbList>
        {crumbs.map((crumb, i) => (
          <span key={i} className="contents">
            {i > 0 && <BreadcrumbSeparator />}
            <BreadcrumbItem>
              {crumb.href ? (
                <BreadcrumbLink href={crumb.href} className="flex items-center gap-1.5">
                  {i === 0 ? (
                    <>
                      <Icon name='home' size={14} />
                      <span className="sr-only">{crumb.label}</span>
                    </>
                  ) : (
                    crumb.label
                  )}
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage className="flex items-center gap-1.5">
                  {i === 0 ? (
                    <>
                      <Icon name='home' size={14} />
                      <span className="sr-only">{crumb.label}</span>
                    </>
                  ) : (
                    crumb.label
                  )}
                </BreadcrumbPage>
              )}
            </BreadcrumbItem>
          </span>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}