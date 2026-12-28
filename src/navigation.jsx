import {siteHref} from './sitePaths'
export function Link({href, ...props}) {
  return <a {...props} href={siteHref(href)}/>
}

