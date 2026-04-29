import { uuid, pgTable, text } from 'drizzle-orm/pg-core';

export const notesTable = pgTable("notes", {
    id: uuid().primaryKey(),
    title: text().notNull(),
    note_body: text().notNull()
});