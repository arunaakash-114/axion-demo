import { build } from 'vite'

import { relative } from 'node:path'

// Serve the working single-script build directly on local page requests.
export function startupFallback() {
  let pending
  async function compile() {
    const result = await build({
      configFile: false,
      base: '/__axion/',
      logLevel: 'error',
      build: {
        write: false,
        target: 'es2020',
        assetsInlineLimit: Infinity,
        rolldownOptions: { output: { format: 'iife' } },
      },
    })
    return new Map(result.output.map(item => [
      item.fileName, item.type === 'chunk' ? item.code : item.source,
    ]))
  }
  return {
    name: 'axion-startup-fallback',
    apply: 'serve',
    handleHotUpdate({server, file}) {
      pending = undefined
      server.config.logger.info(`[vite] page reload ${relative(server.config.root, file)}`, { timestamp: true })
      server.ws.send({type:'full-reload'})
      return []
    },
    configureServer(server) {
      server.middlewares.use(async (req,res,next)=>{
        const url = new URL(req.url, 'http://localhost')
        const page = req.method === 'GET' && req.headers.accept?.includes('text/html') &&
          (url.pathname === '/index.html' || !url.pathname.includes('.'))
        if (page && url.searchParams.has('bundled')) {
          url.searchParams.delete('bundled')
          res.writeHead(302, {Location: url.pathname + url.search})
          return res.end()
        }
        if (!page && !url.pathname.startsWith('/__axion/')) return next()
        try {
          pending ??= compile()
          const files = await pending
          const name = page ? 'index.html' : url.pathname.slice('/__axion/'.length)
          if (!files.has(name)) return next()
          const body = files.get(name)
          res.setHeader('Cache-Control','no-store')
          res.setHeader('Content-Type', page ? 'text/html; charset=utf-8' :
            name.endsWith('.js') ? 'text/javascript' : 'text/css')
          res.end(page ? body.replace('type="module" crossorigin', 'defer').replace('</body>', '<script async type="module" src="/@vite/client"></script></body>') : body)
        } catch (error) {
          pending = undefined
          next(error)
        }
      })
    },
  }
}

