import express from 'express';
import request from 'supertest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createApp } from './app.js';
import { errorHandler } from './errors.js';

describe('API errors carry a code, never user-facing text (i18n criterion 7)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('answers an unknown route with 404 and the not_found code only', async () => {
    const res = await request(createApp()).get('/does-not-exist');

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: { code: 'not_found' } });
  });

  it('answers malformed JSON with 400 and the invalid_json code only', async () => {
    const res = await request(createApp())
      .post('/health')
      .set('Content-Type', 'application/json')
      .send('{ not json');

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: { code: 'invalid_json' } });
  });

  it('answers an unexpected failure with 500 and does not leak its message', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const app = express();
    app.get('/boom', () => {
      throw new Error('database password is hunter2');
    });
    app.use(errorHandler);

    const res = await request(app).get('/boom');

    expect(res.status).toBe(500);
    expect(res.body).toEqual({ error: { code: 'internal_error' } });
    expect(JSON.stringify(res.body)).not.toContain('hunter2');
  });

  it('logs the failure on the server so it can be investigated', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    const app = express();
    app.get('/boom', () => {
      throw new Error('boom');
    });
    app.use(errorHandler);

    await request(app).get('/boom');

    expect(log).toHaveBeenCalledTimes(1);
  });
});
