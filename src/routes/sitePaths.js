const prefix = (import.meta.env.VITE_SITE_PATH || '').replace(/\/$/, '')
export const sitePath = location.pathname.slice(prefix.length).replace(/\/$/, '') || '/'

export function siteHref(href) {
  if (!prefix || !href.startsWith('/')) return href
  const [path, hash] = href.split('#')
  const slash = path.endsWith('/') || path.includes('.') ? '' : '/'
  return prefix + path + slash + (hash ? '#' + hash : '')
}


