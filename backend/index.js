import express from 'express'
const userRouter = require('./routes/user.routes')
const bookingRouter = require('./routes/booking.routes')

const PORT = process.env.PORT || 5000

const app = express()

app.use(express.json())
app.use('/api', userRouter)
app.use('/api', bookingRouter)

app.listen(PORT, () => console.log('SERVER started on port ' + PORT))