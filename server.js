const express = require('express');
const app = express();

const { v4: uuidv4 } = require('uuid');

const PORT = 3000;

app.use(express.json());

let notes = [];

app.get('/', (req, res) => {
    res.send('Health Check');
});

app.get('/api/getAllNotes', (req, res) => {
    res.json(notes);
});

app.get('/api/getNote/:id', (req, res) => {
    const id = req.params.id;

    for (const note of notes) {
        if(note.id === id) {
            res.status(200).json({
                status: "success",
                result: note
            });
        }
    }

    res.status(404).json({
        status: "error",
        message: "Note not found"
    });
})

app.post('/api/postNote', (req, res) => {
    const title = req.body.title;
    const note_body = req.body.note_body;

    if(!note_body) return res.status(404).json({
        status: "error",
        message: "Note not found"
    });

    if(!title) title = 'Untitled Note';

    let new_note = {
        id: uuidv4(),
        title,
        note_body
    }

    notes.push(new_note);

    res.status(200).json({
        status: "success",
        body: new_note
    });
});

app.put('/api/updateNote/:id', (req, res) => {
    const id = req.params.id;
    const title = req.body.title;
    const note_body = req.body.note_body;


    for(const note of notes) {
        if(note.id === id) {
            note.title = title;
            note.note_body = note_body;
        }
        res.status(201).json({
            status: "success",
            result: note
        });
    }

    res.status(404).json({
        status: 'error',
        message: 'Note not found'
    });

})

app.delete('/api/deleteNote/:id', (req, res) => {
    const id = req.params.id;

    notes = notes.filter(note => note.id != id);
    res.status(204).json({
        status: "success",
        message: "Note successfully deleted"
    });
});

app.listen(PORT, () => {
    console.log(`Server started on PORT: ${PORT}`);
});