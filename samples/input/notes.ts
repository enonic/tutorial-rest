import type { Request, Response } from '@enonic-types/core';
import newRouter from '/lib/router';
import { create, get, list, remove, update } from '/lib/notes';

// tag::helpers[]
interface NoteInput {
  title: string;
  content: string;
}

function json(status: number, body: unknown, headers?: Record<string, string>): Response {
  return {
    status,
    contentType: 'application/json',
    body: JSON.stringify(body),
    headers
  };
}

function error(status: number, message: string): Response {
  return json(status, { error: { status, message } });
}
// end::helpers[]

// tag::parse[]
function parseNote(req: Request): NoteInput | string {
  let input: Partial<NoteInput>;
  try {
    input = JSON.parse(req.body as string);
  } catch {
    return 'The request body must be valid JSON';
  }
  if (!input || typeof input.title !== 'string' || input.title.trim() === '') {
    return 'The "title" field is required';
  }
  return {
    title: input.title.trim(),
    content: typeof input.content === 'string' ? input.content : ''
  };
}
// end::parse[]

const router = newRouter();

// tag::list[]
router.get('/?', (req) => {
  let notes = list();

  const q = req.params.q;
  if (typeof q === 'string') {
    const term = q.toLowerCase();
    notes = notes.filter((note) => note.title.toLowerCase().indexOf(term) !== -1);
  }

  const limit = req.params.limit;
  if (limit !== undefined) {
    const max = Number(limit);
    if (typeof limit !== 'string' || !(max >= 1) || Math.floor(max) !== max) {
      return error(400, 'The "limit" parameter must be a positive whole number');
    }
    notes = notes.slice(0, max);
  }

  return json(200, { notes });
});
// end::list[]

// tag::create[]
router.post('/?', (req) => {
  const input = parseNote(req);
  if (typeof input === 'string') {
    return error(400, input);
  }
  const note = create(input.title, input.content);
  return json(201, note, { Location: `${req.path}/${note.id}` });
});
// end::create[]

// tag::one[]
router.get('/{id}', (req) => {
  const note = get(req.pathParams.id as string);
  return note ? json(200, note) : error(404, 'Note not found');
});
// end::one[]

// tag::update[]
router.put('/{id}', (req) => {
  const input = parseNote(req);
  if (typeof input === 'string') {
    return error(400, input);
  }
  const note = update(req.pathParams.id as string, input.title, input.content);
  return note ? json(200, note) : error(404, 'Note not found');
});
// end::update[]

// tag::delete[]
router.delete('/{id}', (req) => {
  return remove(req.pathParams.id as string) ? { status: 204 } : error(404, 'Note not found');
});
// end::delete[]

export function all(req: Request): Response {
  return router.dispatch(req);
}
