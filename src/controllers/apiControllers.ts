import { v4 as uuidv4 } from "uuid";
import { Request, Response } from 'express';
import { z } from 'zod';
import dotenv from 'dotenv';
import { db } from '../db/db.js';
import { notesTable  } from "../db/schema.js";
import { eq } from 'drizzle-orm';

dotenv.config({path: './src/.env'});

const idSchema = z.string().uuid();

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

export async function getAllNotes(req: Request, res: Response) { 
    try {
        const notes: note[] = await db.select().from(notesTable);
        
        res.status(200).json({
            status: "success",
            result: notes
        });
    } catch (error) {
        console.error('Internal Server Error:', error);
        res.status(500).json({
            status: "error",
            message: "internal server error"
        });
    }
}

export async function getNote(req: Request, res: Response) {
    try {
        const id_result = idSchema.safeParse(req.params.id);

        if(!id_result.success) {
            return res.status(400).json({
                status: 'error',
                message: 'Invalid ID format'
            });
        }

        const id = id_result.data;

        const [note] = await db.select().from(notesTable).where(eq(notesTable.id, id as string));

        if(!note) {
            return res.status(404).json({
                status: "error",
                message: "Note not found"
            });
        }

        res.status(200).json({
            status: 'success',
            result: note
        });

    } catch (error) {
        console.error('Internal Server Error:', error);
        res.status(500).json({
            status: "error",
            message: "internal server error"
        });
    }
}

export async function postNote(req: Request, res: Response) {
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

    const post = await db.insert(notesTable).values(new_note).returning();

    // notes.push(new_note);

    res.status(201).json({
        status: "success",
        result: post
    });
}

export async function updateNote(req: Request, res: Response) {
    const id_result = idSchema.safeParse(req.params.id);

    if(!id_result.success) {
        return res.status(400).json({
            status: 'error',
            message: 'Invalid ID format'
        });
    }

    const id = id_result.data;
    
    const result = noteSchema.safeParse(req.body);

    if(!result.success) {
        return res.status(400).json({
            status: 'error',
            message: result.error.format()
        });
    }

    const [updated_note] = await db.update(notesTable).set({
        title: result.data.title,
        note_body: result.data.note_body
    }).where(eq(notesTable.id, id as string)).returning();
    
    if(!updated_note) {
        return res.status(404).json({
            status: 'error',
            message: 'Note not found'
        });
    }

    res.status(200).json({
        status: "success",
        result: updated_note
    });
}

export async function deleteNote(req: Request, res: Response) {
    const id_result = idSchema.safeParse(req.params.id);

    if(!id_result.success) {
        return res.status(400).json({
            status: 'error',
            message: 'Invalid ID format'
        });
    }

    const id = id_result.data;

    const deleted = await db.delete(notesTable).where(eq(notesTable.id, id as string)).returning();

    if(deleted.length === 0) {
        return res.status(404).json({
            status: 'error',
            message: 'Note not found'
        });
    }

    res.status(204).send();
}