import { SxStyleProp } from '@vtex/brand-ui'
import styles from './styles'
import type { Locale, LocalizedString } from 'utils/context/libraryContext'

export function HighlightedText({
  text,
  query,
}: {
  text: string
  query?: string
}) {
  const trimmed = query?.trim()
  if (!trimmed) return <>{text}</>

  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const parts = text.split(new RegExp(`(${escaped})`, 'ig'))
  const normalized = trimmed.toLowerCase()

  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === normalized ? (
          <strong key={index} style={{ fontWeight: 700 }}>
            {part}
          </strong>
        ) : (
          part
        )
      )}
    </>
  )
}

type NestedSidebarNode = {
  slug: string | LocalizedString
  method?: string
  endpoint?: string
  children: NestedSidebarNode[]
}

export const isInActivePath = (
  node: NestedSidebarNode,
  activeSlug: string,
  locale: Locale
): boolean => {
  const children = node.children || []
  if (!node.slug) {
    return children.some((child) => isInActivePath(child, activeSlug, locale))
  }

  const slug = typeof node.slug === 'string' ? node.slug : node.slug[locale]
  const item = node.method
    ? `${slug}#${node.method.toLowerCase()}-${node.endpoint}`
    : slug

  if (item === activeSlug || slug === activeSlug) return true

  return children.some((child) => isInActivePath(child, activeSlug, locale))
}

type SidebarVisibilityNode = {
  slug?: string | Partial<Record<Locale, string>>
  type?: string
  children?: SidebarVisibilityNode[]
}

/**
 * Localized label of a navigation item. Falls back to English when the item
 * has no name for the current locale.
 */
export const getLocalizedName = (
  name: string | Partial<Record<Locale, string>> | undefined,
  locale: Locale
): string => {
  if (!name) return ''
  if (typeof name === 'string') return name
  return name[locale] ?? name.en ?? ''
}

/**
 * Whether a navigation item is shown for the given locale. An item whose
 * `slug` is a per-locale object without an entry for the locale is hidden, so
 * a page can exist in some languages only. String slugs are always shown.
 * A divider is hidden when it has children and none of them is shown.
 */
export const isVisibleInLocale = (
  node: SidebarVisibilityNode,
  locale: Locale
): boolean => {
  if (node.type === 'divider') {
    const children = node.children || []
    return (
      children.length === 0 ||
      children.some((child) => isVisibleInLocale(child, locale))
    )
  }
  const { slug } = node
  if (!slug || typeof slug !== 'object') return true
  return slug[locale] != null
}

export const styleByLevelNormal = (isHamburgerMenu = false) => {
  const normal: SxStyleProp = {
    gap: isHamburgerMenu ? '8px' : '3px',
    alignItems: 'flex-start',
    ...(isHamburgerMenu
      ? {
          minHeight: '44px',
          alignItems: 'center',
        }
      : {}),
  }

  return normal
}

export const textStyle = (
  active: boolean,
  isHamburgerMenu = false,
  isExpandable = false
) => {
  const hamburgerText: SxStyleProp = isHamburgerMenu
    ? {
        fontSize: '15px',
        lineHeight: '22px',
        paddingBlock: '11px',
        minHeight: '44px',
        color: active ? '#D71D55' : '#4A596B',
        fontWeight: '400',
        flex: 1,
        minWidth: 0,
        whiteSpace: 'normal',
        overflowWrap: 'break-word',
        alignItems: 'center',
      }
    : isExpandable
    ? {
        fontWeight: '500',
      }
    : {}

  if (active) {
    const textStyleActive: SxStyleProp = {
      ...styles.elementActive,
      ...hamburgerText,
    }
    return textStyleActive
  }
  const textStyle: SxStyleProp = {
    ...styles.elementText,
    ...hamburgerText,
  }

  return textStyle
}
