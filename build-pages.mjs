import { build } from 'vite'
import { copyFile, mkdir } from 'node:fs/promises'
import {routes} from './src/routes/routes.js'

process.env.VITE_SITE_PATH = '/axion-demo/'
await build({base: process.env.VITE_SITE_PATH})
for (const {url:path} of [...routes, {url:'/roi-calculator'}]) {
  if (path === '/') continue
  await mkdir('dist' + path, {recursive:true})
  await copyFile('dist/index.html', 'dist' + path + '/index.html')
}
await copyFile('dist/index.html', 'dist/404.html')
