const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('users server is available');
})

// TODO: save to the database
const users = [
    { id: 1, name: 'Selina', email: 'selina@gmail.com' },
    { id: 2, name: 'Seruna', email: 'seruna@gmail.com' },
    { id: 3, name: 'Riya', email: 'riya@gmail.com' }
]

app.get('/users', (req, res) => {
    res.send(users)
})

app.post('/users', (req, res) => {
    console.log('post method called', req.body);
    const newUser = req.body;
    newUser.id = users.length + 1;
    users.push(newUser)
    res.send(newUser);
})

app.listen(port, () => {
    console.log(`Users Server Started on Port: ${port}`)
})


/*

Server Side: (Post)
-----------

json parse and set into middleware

app.use(express.json());    --> middleware

app.post('/users', (req, res) => {
    console.log('post method called', req.body);
    const newUser = req.body;
    newUser.id = users.length + 1;
    users.push(newUser)
    res.send(newUser);
})

*/