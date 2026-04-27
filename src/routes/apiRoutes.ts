import { Router, Response, Request } from 'express';

import { getAllNotes, getNote, postNote, updateNote, deleteNote } from '../controllers/apiControllers.js';

const router = Router();

router.get('/getAllNotes', getAllNotes);

router.get('/getNote/:id', getNote);

router.post('/postNote', postNote);

router.put('/updateNote/:id', updateNote)

router.delete('/deleteNote/:id', deleteNote);

export default router;