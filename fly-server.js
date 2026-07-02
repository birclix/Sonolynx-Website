import { serve } from '@hono/node-server' // Hono adapter for Node.js
import { Hono } from 'hono'
import { serveStatic } from '@hono/node-server/serve-static'
import handler from './dist/server/index.js'

const app = new Hono()

// Serve static files from dist/client
app.use('/assets/*', serveStatic({ root: './dist/client' }))
app.use('/screenshots/*', serveStatic({ root: './dist/client' }))
app.use('/logo.png', serveStatic({ path: './dist/client/logo.png' }))
app.use('/favicon.png', serveStatic({ path: './dist/client/favicon.png' }))
app.use('/robots.txt', serveStatic({ path: './dist/client/robots.txt' }))

// Handle all other requests with the TanStack Start handler
app.all('*', async (c) => {
  try {
    return await handler.fetch(c.req.raw, {}, {})
  } catch (e) {
    console.error('SSR Error:', e)
    return c.text('Internal Server Error', 500)
  }
})

const port = process.env.PORT || 3000
console.log(`Server is running on port ${port}`)

serve({
  fetch: app.fetch,
  port: Number(port)
})
