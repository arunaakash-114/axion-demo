import {siteHref} from '../../../routes/sitePaths.js'
export function Link({href, ...props}) {
  return <a {...props} href={siteHref(href)}/>
}


export function Logo(){
  return <Link href="/" className="logo">
    <img src={siteHref('/photos/logo/Logo.png')} width="200" height="71" alt="STM MEXA"/>
  </Link>
}
