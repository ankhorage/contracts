import { describe, expect, it } from 'bun:test';

import { isDataSchema } from './data';
import { STORAGE_ERROR_RESULT_SCHEMA, STORAGE_IDENTITY_SCHEMA } from './storage';
import type { StorageReadAdapter, StorageReadErrorCode } from './storageRead';
import {
  STORAGE_READ_INPUT_SCHEMA,
  STORAGE_READ_OPERATION_RESULT_SCHEMA,
  STORAGE_READ_RESULT_SCHEMA,
} from './storageRead';

const OBJECT_BYTES = new Uint8Array([1, 2, 3, 4]);

const adapter: StorageReadAdapter = {
  read(input) {
    const notFound: StorageReadErrorCode = 'not_found';
    const tooLarge: StorageReadErrorCode = 'size_limit_exceeded';

    if (input.path !== 'authoring/hero.png') {
      return Promise.resolve({
        ok: false,
        error: { code: notFound, message: 'Object not found.' },
      });
    }

    if (input.maxBytes !== undefined && OBJECT_BYTES.byteLength > input.maxBytes) {
      return Promise.resolve({
        ok: false,
        error: { code: tooLarge, message: 'Object exceeds maxBytes.' },
      });
    }

    return Promise.resolve({
      ok: true,
      data: {
        storageId: input.storageId,
        bucket: input.bucket,
        path: input.path,
        body: OBJECT_BYTES,
        sizeBytes: OBJECT_BYTES.byteLength,
        contentType: 'image/png',
      },
    });
  },
};

describe('storage byte read', () => {
  it('returns bytes with the stable storage identity', async () => {
    const result = await adapter.read({
      storageId: 'primary',
      bucket: 'media',
      path: 'authoring/hero.png',
    });

    expect(result).toEqual({
      ok: true,
      data: {
        body: OBJECT_BYTES,
        bucket: 'media',
        contentType: 'image/png',
        path: 'authoring/hero.png',
        sizeBytes: 4,
        storageId: 'primary',
      },
    });
  });

  it('reports a missing object with the not_found error code', async () => {
    const result = await adapter.read({ bucket: 'media', path: 'missing.png' });

    expect(result).toEqual({
      ok: false,
      error: { code: 'not_found', message: 'Object not found.' },
    });
  });

  it('fails without partial bytes when the object exceeds maxBytes', async () => {
    const result = await adapter.read({
      bucket: 'media',
      path: 'authoring/hero.png',
      maxBytes: 3,
    });

    expect(result.ok).toBe(false);
    expect(result).not.toHaveProperty('data');
    expect(result).toMatchObject({ error: { code: 'size_limit_exceeded' } });
  });
});

describe('storage byte read schemas', () => {
  it('publishes valid serializable schemas that reuse the storage identity', () => {
    const schemas = [
      STORAGE_READ_INPUT_SCHEMA,
      STORAGE_READ_RESULT_SCHEMA,
      STORAGE_READ_OPERATION_RESULT_SCHEMA,
    ] as const;

    expect(schemas.every(isDataSchema)).toBe(true);
    expect(JSON.parse(JSON.stringify(schemas))).toEqual(schemas);
    expect(STORAGE_READ_INPUT_SCHEMA.required).toEqual(STORAGE_IDENTITY_SCHEMA.required);
    expect(STORAGE_READ_INPUT_SCHEMA.properties).toMatchObject({
      ...STORAGE_IDENTITY_SCHEMA.properties,
      maxBytes: { type: 'integer' },
    });
    expect(STORAGE_READ_RESULT_SCHEMA.required).toEqual(['bucket', 'path', 'body', 'sizeBytes']);
    expect(STORAGE_READ_RESULT_SCHEMA.properties.body).toEqual({
      type: 'string',
      format: 'base64',
    });
    expect(STORAGE_READ_OPERATION_RESULT_SCHEMA.oneOf[0].required).toEqual(['ok', 'data']);
    expect(STORAGE_READ_OPERATION_RESULT_SCHEMA.oneOf[1]).toBe(STORAGE_ERROR_RESULT_SCHEMA);
  });
});
