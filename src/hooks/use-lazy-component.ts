import {
  useCallback,
  useState,
  type ComponentType,
  type KeyboardEvent,
} from 'react';

type Load<P> = () => Promise<ComponentType<P>>;

// `load` must be a stable, module-level function.
export function useLazyComponent<P>(load: Load<P>) {
  const [Component, setComponent] = useState<ComponentType<P> | null>(null);

  const preload = useCallback(() => {
    load().catch(() => {});
  }, [load]);

  // A failed load leaves the trigger in place, so the next click retries.
  const show = useCallback(() => {
    load()
      .then((loaded) => setComponent(() => loaded))
      .catch(() => {});
  }, [load]);

  return { Component, preload, show };
}

export function useLazyMenu<P>(load: Load<P>) {
  const { Component: Menu, preload, show } = useLazyComponent(load);

  const triggerProps = {
    'aria-haspopup': 'menu',
    'aria-expanded': false,
    onPointerEnter: preload,
    onFocus: preload,
    onClick: show,
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        show();
      }
    },
  } as const;

  return { Menu, triggerProps };
}
