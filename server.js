import express from 'express'
import userRoute from './routes/userRoute.js'
import mongoose from 'mongoose'
import User from './models/userModel.js'




const port = process.env.PORT

mongoose.connect(process.env.MONGO_URI)
const db = mongoose.connection
db.once('open', async() => {
    if (await User.countDocuments().exec() > 0) return
    Promise.all([
        User.create( { name: 'User 1'}),
        User.create( { name: 'User 2'}),
        User.create( { name: 'User 3'}),
        User.create( { name: 'User 4'}),
        User.create( { name: 'User 5'}),
        User.create( { name: 'User 6'}),
        User.create( { name: 'User 7'}),
        User.create( { name: 'User 8'}),
        User.create( { name: 'User 9'}),
        User.create( { name: 'User 10'})
    ]).then(() => console.log('Added Users'))
})

const app = express()

app.use(express.json())


app.use('/api/user', userRoute)





app.listen(port, console.log(`Server running on port ${port}`))