// Permettre de poser des questions via le terminal et recup réponse

import { createInterface } from 'node:readline/promises'
const app = createInterface(process.stdin, process.stdout)
const r1 = await app.question("Q1 ? ") // await = mettre en pause mais ça reste asynchrone
const r2 = await app.question('Q2 ? ')

console.log('les réponses', r1, r2)
app.close()