import { v4 as uuidv4 } from "uuid";
import { Request, Response } from 'express';

type note = {
    id: string,
    title: string,
    note_body: string,
};

let notes: note[] = [];

export function getAllNotes(req: Request, res: Response) { 
    res.json({
        status: "success",
        result: notes
    })
}

export function getNote(req: Request, res: Response) {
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
}

export function postNote(req: Request, res: Response) {
    let title = req.body.title;
    const note_body = req.body.note_body;

    if(!note_body) return res.status(400).json({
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
}

export function updateNote(req: Request, res: Response) {
    const id = req.params.id;
    const title = req.body.title;
    const note_body = req.body.note_body;

    const note: note | undefined = notes.find(n => n.id === id);
    
    if(!note) {
        return res.status(404).json({
            status: 'error',
            message: 'Note not found'
        });
    }

    note.title = title;
    note.note_body = note_body;

    res.status(201).json({
        status: "success",
        result: note
    });
}

export function deleteNote(req: Request, res: Response) {
    const id = req.params.id;

    notes = notes.filter(note => note.id != id);
    res.status(204).json({
        status: "success",
        message: "Note successfully deleted"
    });
}