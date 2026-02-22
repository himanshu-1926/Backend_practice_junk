    import express from 'express'

    const app = express()

    const port = 3000

    // app.get('/', (req, res) => {

    //     res.send('hii hmnsh welcome to express server')
        
    // })

    // app.get('/ice-tea', (req, res) => {

    //     res.send('what ice-tea would u prefer')
        
    // })
    // app.get('/instagram', (req, res) => {

    //     res.send('welcome to hmnsh instagram page')
        
    // })

    app.use(express.json())

    let teaData = []
    let nextId = 1

    app.get('/teas', (req, res) => {
    res.status(200).send(teaData)
})

    app.post('/teas', (req, res) => {
        const {name, price} = req.body
        const newTea = {id: nextId++, name, price}
        teaData.push(newTea)
        res.status(201).send(newTea)
    }) 

    app.listen(port, () => {
    console.log(`Server is running at port: ${port}...`)
    })