import express from 'express';
import cors from 'cors'
import authRoute from './routes/auth/route'
import env from 'dotenv'
env.config()
const app = express()
const port = 3000
import cookieParser from "cookie-parser";
app.use(cookieParser());
app.use(cors({origin:'http://localhost:5173',credentials:true}))
app.use(express.json())

app.use('/auth', authRoute)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
