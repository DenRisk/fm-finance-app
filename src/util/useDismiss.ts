import {RefObject, useEffect} from 'react';

/** Closes a popup on a click outside of `ref` or on Escape. */
export const useDismiss = (ref: RefObject<HTMLElement | null>, open: boolean, close: () => void) => {
    useEffect(() => {
        if (!open) return;
        const onPointer = (event: PointerEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) close();
        };
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') close();
        };
        document.addEventListener('pointerdown', onPointer);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('pointerdown', onPointer);
            document.removeEventListener('keydown', onKey);
        };
    }, [ref, open, close]);
};
