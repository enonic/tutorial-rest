import type { Request, Response } from '@enonic-types/core';
import newRouter from '/lib/router';
import { create, get, list, remove } from '/lib/notes';

const router = newRouter();

// tag::collection[]
router.get('/?', () => ({
  contentType: 'application/json',
  body: { notes: list() }
}));

router.post('/?', (req) => {
  const input = JSON.parse(req.body as string);
  return {
    contentType: 'application/json',
    body: create(input.title, input.content)
  };
});
// end::collection[]

// tag::single[]
router.get('/{id}', (req) => ({
  contentType: 'application/json',
  body: get(req.pathParams.id as string)
}));

router.delete('/{id}', (req) => {
  remove(req.pathParams.id as string);
  return { status: 204 };
});

// end::single[]
export function all(req: Request): Response {
  return router.dispatch(req);
}
