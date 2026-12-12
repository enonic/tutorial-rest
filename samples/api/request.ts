import type { Request, Response } from '@enonic-types/core';

export function GET(req: Request): Response {
  return {
    contentType: 'application/json',
    body: {
      method: req.method,
      path: req.path,
      params: req.params,
      headers: req.headers
    }
  };
}
