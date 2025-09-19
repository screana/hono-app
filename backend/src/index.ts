import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import dotenv from 'dotenv'

dotenv.config()

const app = new Hono()

app.get('/', (c) => c.text('Hello, Hono!'))

const port = 3000
serve({ fetch: app.fetch, port: Number(port) })

console.log(`Server is running at http://localhost:${port}`)