"use client";

import {
    useCallback,
    useLayoutEffect,
    useRef,
    type FocusEvent,
    type PointerEvent,
} from "react";
import { usePrefersReducedMotion } from "@/shared/lib/use-media-query";

type Edge = { x: number; velocity: number; target: number };

// Exact step of a critically damped spring. Retargeting keeps its velocity,
// even if the pointer crosses several links between frames.
function advance(edge: Edge, speed: number, dt: number) {
    const offset = edge.x - edge.target;
    const delta = (edge.velocity + speed * offset) * dt;
    const decay = Math.exp(-speed * dt);
    edge.x = edge.target + (offset + delta) * decay;
    edge.velocity = (edge.velocity - speed * delta) * decay;
}

function createPill(pill: HTMLElement, list: HTMLElement) {
    const left: Edge = { x: 0, velocity: 0, target: 0 };
    const right: Edge = { ...left };
    let width = 0;
    let frame = 0;
    let last = 0;

    function paint() {
        const speed = Math.abs(left.velocity + right.velocity) / 2;
        const scaleX = (right.x - left.x) / width;
        const scaleY = 1 - Math.min(0.1, speed / 24000);
        pill.style.transform = `translateX(${left.x}px) scale(${scaleX}, ${scaleY})`;
    }

    function settle() {
        cancelAnimationFrame(frame);
        frame = 0;
        left.x = left.target;
        right.x = right.target;
        left.velocity = right.velocity = 0;
        paint();
    }

    function tick(now: number) {
        const dt = Math.max(0, now - last) / 1000;
        last = now;
        // The leading edge moves faster. A longer trip stretches the pill more.
        const forward = left.target + right.target > left.x + right.x;
        advance(left, forward ? 20 : 28, dt);
        advance(right, forward ? 28 : 20, dt);
        const error = Math.abs(left.x - left.target) + Math.abs(right.x - right.target);
        if (error < 0.1) {
            settle();
            return;
        }
        paint();
        frame = requestAnimationFrame(tick);
    }

    function move(link: HTMLElement | null, instant: boolean) {
        const bounds = list.getBoundingClientRect();
        if (!link || !bounds.width) {
            pill.style.opacity = "0";
            return;
        }

        const rect = link.getBoundingClientRect();
        width = bounds.width;
        left.target = rect.left - bounds.left;
        right.target = rect.right - bounds.left;
        // A brief trip outside the menu can interrupt the fade. Only a
        // completely invisible pill should start fresh at the new link.
        const hidden = pill.style.opacity !== "1" && getComputedStyle(pill).opacity === "0";
        if (instant || hidden) {
            settle();
        } else if (!frame) {
            last = performance.now();
            frame = requestAnimationFrame(tick);
        }
        pill.style.opacity = "1";
    }

    return { move, dispose: () => cancelAnimationFrame(frame) };
}

export function useNavPill(activeId: string | null) {
    const listRef = useRef<HTMLUListElement>(null);
    const pillRef = useRef<HTMLSpanElement>(null);
    const motion = useRef<ReturnType<typeof createPill> | null>(null);
    const hovered = useRef<HTMLAnchorElement | null>(null);
    const reducedMotion = usePrefersReducedMotion();

    const update = useCallback((instant = false) => {
        const list = listRef.current;
        if (!list) return;
        const link = hovered.current
            ?? list.querySelector<HTMLElement>("a:focus-visible")
            ?? list.querySelector<HTMLElement>("a[aria-current]");
        motion.current?.move(link, instant || reducedMotion);
    }, [reducedMotion]);

    useLayoutEffect(() => {
        const list = listRef.current;
        const pill = pillRef.current;
        if (!list || !pill) return;
        const animation = createPill(pill, list);
        motion.current = animation;
        const sync = () => {
            if (!list.offsetWidth) hovered.current = null;
            update(true);
        };
        const observer = new ResizeObserver(sync);
        observer.observe(list);
        for (const item of list.children) observer.observe(item);
        sync();
        return () => {
            observer.disconnect();
            animation.dispose();
            motion.current = null;
        };
    }, [update]);

    useLayoutEffect(() => {
        if (!hovered.current) update();
    }, [activeId, update]);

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
