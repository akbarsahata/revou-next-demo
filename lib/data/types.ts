import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import { eventsTable } from "./tables";
import { db } from './db';

export type EventInsert = InferInsertModel<typeof eventsTable>;
export type EventSelect = InferSelectModel<typeof eventsTable>;
export type EventUpdate = Partial<Omit<EventInsert, 'id' | 'createdAt' | 'updatedAt'>>;

export type Db = typeof db
