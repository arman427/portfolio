"use client";

import {
    useCallback,
    useRef,
    type FocusEvent,
    type PointerEvent,
} from "react";
import { useSlidingPill } from "@/shared/lib/use-sliding-pill";

export function useNavPill(activeId: string | null) {
    const hovered = useRef<HTMLAnchorElement | null>(null);
    const getTarget = useCallback((list: HTMLUListElement) => {
        if (!list.offsetWidth) hovered.current = null;
        return hovered.current
            ?? list.querySelector<HTMLElement>("a:focus-visible")
            ?? list.querySelector<HTMLElement>("a[aria-current]");
    }, []);
    const { listRef, pillRef, update } = useSlidingPill(activeId, getTarget);

    const listProps = {
        onPointerOver(event: PointerEvent<HTMLUListElement>) {
            if (event.pointerType === "touch") return;
            const link = (event.target as Element).closest("a");
            if (!link || link === hovered.current) return;
            hovered.current = link;
            update();
        },
        onPointerLeave() {
            hovered.current = null;
            update();
        },
        onFocus(event: FocusEvent<HTMLUListElement>) {
            if (!event.target.matches(":focus-visible")) return;
            hovered.current = null;
            update(true);
        },
        onBlur(event: FocusEvent<HTMLUListElement>) {
            if (!event.currentTarget.contains(event.relatedTarget)) update(true);
        },
    };

    return { listRef, pillRef, listProps };
}
