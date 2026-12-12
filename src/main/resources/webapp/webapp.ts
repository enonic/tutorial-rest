import type { Response } from '@enonic-types/core';
import { apiUrl } from '/lib/xp/portal';

export function GET(): Response {
  return {
    contentType: 'application/json',
    body: {
      name: 'Notes',
      notes: apiUrl({ api: `${app.name}:notes` })
    }
  };
}
