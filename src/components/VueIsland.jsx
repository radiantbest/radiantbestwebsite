import { useEffect, useRef } from 'react';
import { createApp, h, reactive } from 'vue';

/**
 * Mounts a Vue 3 component inside the React tree.
 * Props stay reactive: when React re-renders with new props, the Vue component updates in place.
 * Callback props (e.g. onSubmitted) are passed straight through.
 */
export default function VueIsland({ component, props = {}, className }) {
  const el = useRef(null);
  const state = useRef(null);

  useEffect(() => {
    state.current = reactive({ ...props });
    const app = createApp({ render: () => h(component, state.current) });
    app.mount(el.current);
    return () => app.unmount();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [component]);

  useEffect(() => {
    if (state.current) Object.assign(state.current, props);
  });

  return <div ref={el} className={className} />;
}
