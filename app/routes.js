var Todo = require('./models/todo');

async function getTodos(res) {
    try {
        const todos = await Todo.find();
        res.json(todos); // return all todos in JSON format
    } catch (err) {
        res.status(500).send(err);
    }
};

module.exports = function (app) {

    // api ---------------------------------------------------------------------
    // get all todos
    app.get('/api/todos', async function (req, res) {
        // use mongoose to get all todos in the database
        await getTodos(res);
    });

    // create todo and send back all todos after creation
    app.post('/api/todos', async function (req, res) {
        try {
            // create a todo, information comes from AJAX request from Angular
            await Todo.create({
                text: req.body.text,
                done: false
            });

            // get and return all the todos after you create another
            await getTodos(res);
        } catch (err) {
            res.status(500).send(err);
        }
    });

    // delete a todo
    app.delete('/api/todos/:todo_id', async function (req, res) {
        try {
            await Todo.deleteOne({
                _id: req.params.todo_id
            });

            await getTodos(res);
        } catch (err) {
            res.status(500).send(err);
        }
    });

    // application -------------------------------------------------------------
    const path = require('path');
    app.get('*', function (req, res, next) {
        // Jika request ke API atau file statis, lanjutkan ke handler berikutnya
        if (req.path.startsWith('/api/') || req.path.includes('.')) {
            return next();
        }
        res.sendFile(path.join(__dirname, '../public/index.html'));
    });
};
