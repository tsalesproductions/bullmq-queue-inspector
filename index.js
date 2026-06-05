import express from 'express'
import { Queue } from 'bullmq'
import { ExpressAdapter } from '@bull-board/express'
import { createBullBoard } from '@bull-board/api'
import { BullMQAdapter } from '@bull-board/api/bullMQAdapter'

import dotenv from 'dotenv'
dotenv.config()

const app = express()

const minhaQueue = new Queue(process.env.REDIS_QUEUE_NAME, {
  connection: {
    host: process.env.REDIS_HOST,
    port: Number(process.env.REDIS_PORT),
    username: process.env.REDIS_USERNAME, // opcional
    password: process.env.REDIS_PASSWORD, // opcional
    db: Number(process.env.REDIS_DB ?? 0),
  },
})

const serverAdapter = new ExpressAdapter()
serverAdapter.setBasePath('/admin/queues')

createBullBoard({
  queues: [new BullMQAdapter(minhaQueue)],
  serverAdapter,
})

app.use('/admin/queues', serverAdapter.getRouter())

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}/admin/queues`)
})