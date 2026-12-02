import app from './app.js'
process.loadEnvFile()
const PORT = process.env.PORT || 5300
app.listen(PORT, () => {
  console.info(`API on http://localhost:${PORT}`)
})