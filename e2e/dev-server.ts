// Servidor de desarrollo propio de las pruebas: convive con un `npm run dev` abierto.
import { createServer } from 'vite'

const server = await createServer({ server: { port: 4174, strictPort: true } })
await server.listen()
