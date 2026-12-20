import type { ResolverOptions } from 'react-hook-form';
import { describe, expect, it } from 'vitest';

import type { LoginInput } from '@/features/auth/schemas/login';
import { lazyResolver } from '@/libs/lazy-resolver';

const options: ResolverOptions<LoginInput> = {
  fields: {},
  shouldUseNativeValidation: false,
};

describe('lazyResolver', () => {
  it('validates with the loaded resolver', async () => {
    const resolver = lazyResolver<LoginInput>(
      async () => (await import('@/features/auth/schemas/login')).loginResolver,
    );
    const invalid = await resolver(
      { email: 'nope', password: 'short' },
      undefined,
      options,
    );
    expect(Object.keys(invalid.errors).sort()).toEqual(['email', 'password']);

    const valid = await resolver(
      { email: 'test@example.com', password: 'password123' },
      undefined,
      options,
    );
    expect(valid.errors).toEqual({});
  });

  it('reports a root error when loading fails', async () => {
    const resolver = lazyResolver<LoginInput>(() =>
      Promise.reject(new Error('offline')),
    );
    const result = await resolver(
      { email: '', password: '' },
      undefined,
      options,
    );
    expect(result.errors.root).toBeDefined();
  });
});
