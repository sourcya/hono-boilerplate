import { Hono } from 'hono'
import { serveStatic } from 'hono/deno'

const app = new Hono()

app.use('/static/*', serveStatic({
  root: './',
  onNotFound: (path, c) => {
    console.log(`${path} is not found, request: ${c.req.path}`)
  },
}))

app.get('/', (c) => {
  return c.json({ message: 'Hello!' }, 200)
})

app.get('*', (c) => {
  return c.json({ message: 'Not Found!' }, 404)
})

Deno.serve({ port: 8787 }, app.fetch) 