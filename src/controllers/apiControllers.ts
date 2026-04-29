import { v4 as uuidv4 } from "uuid";
import { Request, Response } from 'express';
import { z } from 'zod';

const noteSchema = z.object({
    title: z.string().optional(),
    note_body: z.string()
})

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
    const result = noteSchema.safeParse(req.body);

    if(!result.success) {
        return res.status(400).json({
            status: 'error',
            message: result.error.format()
        });
    }
    
    const { title, note_body } = result.data;

    const new_note = {
        id: uuidv4(),
        title: title || 'Untitled Note',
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
    
    const result = noteSchema.safeParse(req.body);

    if(!result.success) {
        return res.status(400).json({
            status: 'error',
            message: result.error.format()
        });
    }

    const note: note | undefined = notes.find(n => n.id === id);
    
    if(!note) {
        return res.status(404).json({
            status: 'error',
            message: 'Note not found'
        });
    }

    const { title, note_body } = result.data;

    if(title !== undefined) note.title = title;
    if(note_body !== undefined) note.note_body = note_body;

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