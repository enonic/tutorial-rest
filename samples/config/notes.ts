import type { Request, Response } from '@enonic-types/core';
import newRouter from '/lib/router';
import { getUser } from '/lib/xp/auth';
import { get as getContext } from '/lib/xp/context';
import { create, get, list, remove, update } from '/lib/notes';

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

// tag::origin[]
function allowedOrigin(): string {
  const attributes = getContext().attributes || {};
  const fromVhost = attributes['notes.cors.origin'];
  return typeof fromVhost === 'string' ? fromVhost : app.config['cors.origin'] || '*';
}
// end::origin[]

const router = newRouter();

router.filter((req, next) => {
  const start = Date.now();
  const res = next(req);
  log.info(`${req.method} ${req.path} -> ${res.status || 200} (${Date.now() - start} ms)`);
  return res;
});

// tag::cors[]
router.filter((req, next) => {
  const res = req.method === 'OPTIONS' ? { status: 204 } : next(req);
  res.headers = {
    ...res.headers,
    'Access-Control-Allow-Origin': allowedOrigin(),
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  };
  return res;
});
// end::cors[]

router.filter((req, next) => {
  const readOnly = req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS';
  if (!readOnly && !getUser()) {
    return error(401, 'Log in to change notes');
  }
  return next(req);
});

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

router.post('/?', (req) => {
  const input = parseNote(req);
  if (typeof input === 'string') {
    return error(400, input);
  }
  const note = create(input.title, input.content);
  return json(201, note, { Location: `${req.path}/${note.id}` });
});

router.get('/{id}', (req) => {
  const note = get(req.pathParams.id as string);
  if (!note) {
    return error(404, 'Note not found');
  }
  const headers = {
    'Cache-Control': 'private, max-age=0, must-revalidate',
    ETag: `"${note.id}-${Date.parse(note.updatedAt)}"`
  };
  if (req.getHeader('If-None-Match') === headers.ETag) {
    return { status: 304, headers };
  }
  return json(200, note, headers);
});

router.put('/{id}', (req) => {
  const input = parseNote(req);
  if (typeof input === 'string') {
    return error(400, input);
  }
  const note = update(req.pathParams.id as string, input.title, input.content);
  return note ? json(200, note) : error(404, 'Note not found');
});

router.delete('/{id}', (req) => {
  return remove(req.pathParams.id as string) ? { status: 204 } : error(404, 'Note not found');
});

export function all(req: Request): Response {
  return router.dispatch(req);
}
