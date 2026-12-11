import type { ErrorRequestHandler, RequestHandler } from 'express';

/**
 * The API never sends text meant for the user. It sends a stable error code and the
 * frontend translates it into the active language.
 */
export type ErrorCode = 'not_found' | 'invalid_json' | 'internal_error';

export interface ApiErrorBody {
  error: { code: ErrorCode };
}

function body(code: ErrorCode): ApiErrorBody {
  return { error: { code } };
}

function isJsonParseError(err: unknown): boolean {
  return (
    typeof err === 'object' &&
    err !== null &&
    'type' in err &&
    (err as { type: unknown }).type === 'entity.parse.failed'
  );
}

export const notFoundHandler: RequestHandler = (_req, res) => {
  res.status(404).json(body('not_found'));
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, next) => {
  if (res.headersSent) {
    next(err);
    return;
  }

  if (isJsonParseError(err)) {
    res.status(400).json(body('invalid_json'));
    return;
  }

  console.error(err);
  res.status(500).json(body('internal_error'));
};
