import type { Response } from '@enonic-types/core';

export function GET(): Response {
  return {
    status: 200,
    contentType: 'application/json',
    headers: {
      'Cache-Control': 'no-store'
    },
    body: { message: 'Hello from the notes API' }
  };
}
