export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

const notes: Record<string, Note> = {};
let nextId = 1;

create('Welcome', 'This note was created when the app started.');
create('Groceries', 'Milk, bread and coffee.');

export function list(): Note[] {
  return Object.keys(notes).map((id) => notes[id]);
}

export function get(id: string): Note | undefined {
  return notes[id];
}

export function create(title: string, content: string): Note {
  const now = new Date().toISOString();
  const note: Note = {
    id: String(nextId++),
    title,
    content,
    createdAt: now,
    updatedAt: now
  };
  notes[note.id] = note;
  return note;
}

export function update(id: string, title: string, content: string): Note | undefined {
  const note = notes[id];
  if (!note) {
    return undefined;
  }
  note.title = title;
  note.content = content;
  note.updatedAt = new Date().toISOString();
  return note;
}

export function remove(id: string): boolean {
  if (!notes[id]) {
    return false;
  }
  delete notes[id];
  return true;
}
