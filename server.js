const { createServer } = require('http')
const { parse } = require('url')
const next = require('next')
const path = require('path')
const fs = require('fs')

const dev = process.env.NODE_ENV !== 'production'
const hostname = 'localhost'
const port = process.env.PORT || 3000

// Check if we're in production and if static files exist
const isStaticExport = fs.existsSync(path.join(process.cwd(), 'out'))

if (isStaticExport && process.env.NODE_ENV === 'production') {
  // Serve static files for Hostinger
  const express = require('express')
  const app = express()
  
  // Serve static files from the 'out' directory
  app.use(express.static(path.join(process.cwd(), 'out')))
  
  // Handle client-side routing
  app.get('*', (req, res) => {
    res.sendFile(path.join(process.cwd(), 'out', 'index.html'))
  })
  
  app.listen(port, () => {
    console.log(`> Static server ready on http://${hostname}:${port}`)
  })
} else {
  // Use Next.js development server
  const app = next({ dev, hostname, port })
  const handle = app.getRequestHandler()

  app.prepare().then(() => {
    createServer(async (req, res) => {
      try {
        const parsedUrl = parse(req.url, true)
        await handle(req, res, parsedUrl)
      } catch (err) {
        console.error('Error occurred handling', req.url, err)
        res.statusCode = 500
        res.end('internal server error')
      }
    })
      .once('error', (err) => {
        console.error(err)
        process.exit(1)
      })
      .listen(port, () => {
        console.log(`> Ready on http://${hostname}:${port}`)
      })
  })
}
