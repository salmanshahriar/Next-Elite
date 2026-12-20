import type { FieldErrors, FieldValues, Resolver } from 'react-hook-form';

export const lazyResolver =
  <T extends FieldValues>(load: () => Promise<Resolver<T>>): Resolver<T> =>
  async (...args) => {
    let resolver: Resolver<T>;
    try {
      resolver = await load();
    } catch {
      const errors = { root: { type: 'load' } } as FieldErrors<T>;
      return { values: {}, errors };
    }
    return resolver(...args);
  };
