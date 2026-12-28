import { build } from 'vite'
import { copyFile, mkdir } from 'node:fs/promises'
import { solutions } from './src/catalog.js'
import { posts } from './src/posts.js'

process.env.VITE_SITE_PATH = '/axion-demo/'
await build({base: process.env.VITE_SITE_PATH})
const routes = [
  '/about-us','/solutions','/help-center','/gallery','/blogs','/contact-us',
  '/privacy-policy','/terms-and-conditions',
  ...[...solutions, ...posts].map(item => item.url),
]
for (const path of routes) {
  await mkdir('dist' + path, {recursive:true})
  await copyFile('dist/index.html', 'dist' + path + '/index.html')
}
await copyFile('dist/index.html', 'dist/404.html')
