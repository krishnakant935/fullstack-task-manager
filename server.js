const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('.'));

let tasks = [];

app.get('/tasks', (req, res) => res.json(tasks));

app.post('/tasks', (req, res) => {
    tasks.push(req.body.task);
    res.send("Added");
});

app.delete('/tasks/:id', (req, res) => {
    tasks.splice(req.params.id, 1);
    res.send("Deleted");
});

app.listen(3000, () => console.log("Running"));