import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_DIR = path.join(__dirname, 'data')
const TOS_CONFIG = path.join(__dirname, 'tos-config.json')

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR)

const app = express()
app.use(cors())
app.use(express.json())

app.get('/tos/:participantId', (req, res) => {
  const id = parseInt(req.params.participantId, 10)
  const config = JSON.parse(fs.readFileSync(TOS_CONFIG, 'utf8'))
  const skipTos = Array.isArray(config.skipTos) ? config.skipTos : []
  res.json({ showTos: !skipTos.includes(id) })
})

app.post('/save', (req, res) => {
  const data = req.body
  if (!data?.participantId) {
    return res.status(400).json({ error: 'Missing participantId' })
  }
  const filename = `participant_${data.participantId}.json`
  const filepath = path.join(DATA_DIR, filename)
  fs.writeFileSync(filepath, JSON.stringify(data, null, 2), 'utf8')
  res.json({ ok: true, path: filepath })
})

app.listen(3001, () => {
  console.log(`Data server running — files saved to: ${DATA_DIR}`)
})
