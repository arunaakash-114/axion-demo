import {solutions} from '../data/catalog.js'
import {posts} from '../pages/Blogs/posts.js'

export const menu = ['Home','About Us','Solutions','Help Center','Gallery','Blogs','Contact Us'].map((title,i)=>({
  title, url: i ? '/' + title.toLowerCase().replaceAll(' ','-') : '/'
}))
export const resources = [
  {title:'Getting Started',url:'/getting-started'},
  {title:'Site Map',url:'/sitemap'},
  {title:'Privacy Policy',url:'/privacy-policy'},
  {title:'Terms & Conditions',url:'/terms-and-conditions'}
]
export const groups = {Website:menu,Solutions:solutions,Resources:resources,Articles:posts}
export const routes = Object.values(groups).flat()
