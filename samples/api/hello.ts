import type { Response } from '@enonic-types/core';

export function GET(): Response {
  return {
    contentType: 'application/json',
    body: { message: 'Hello from the notes API' }
  };
}
