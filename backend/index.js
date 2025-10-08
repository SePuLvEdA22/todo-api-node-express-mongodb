import express from 'express'
import mongoose, { mongo } from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import todosRouter from './routes/todos.js'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/todos', todosRouter)

const PORT = process.env.PORT || 5000
const MONGO_URI = process.env.MONGO_URI

mongoose.connect(MONGO_URI, { })
  .then(() => {
     console.log('Connected to MongoDB')
     app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`))
  }).catch(err => {
    console.error(`Mongo connection error: ${err}`)
  })