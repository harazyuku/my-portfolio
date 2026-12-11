'use client';

import { useSyncExternalStore } from 'react';

const COUNT_KEY = 'ikehara-press-visitor-number';
const SESSION_KEY = 'ikehara-press-visitor-counted';

let cachedValue: string | null = null;

function readVisitorNumber(): string {
    if (cachedValue !== null) {
        return cachedValue;
    }
    try {
        let count = Number.parseInt(
            window.localStorage.getItem(COUNT_KEY) ?? '0',
            10,
        );
        if (!Number.isFinite(count) || count < 0) {
            count = 0;
        }
        if (!window.sessionStorage.getItem(SESSION_KEY)) {
            count += 1;
            window.localStorage.setItem(COUNT_KEY, String(count));
            window.sessionStorage.setItem(SESSION_KEY, '1');
        }
        cachedValue = String(count).padStart(6, '0');
    } catch {
        // localStorage unavailable (private mode etc.): keep 000000.
        cachedValue = '000000';
    }
    return cachedValue;
}

function subscribe() {
    return () => {};
}

/**
 * Transplanted from hara-brog/resources/js/components/VisitorCounter.tsx.
 * The blog counted visitors server-side (session + DB); with no PHP backend
 * this increments a localStorage counter once per browser session instead,
 * so the number is per-browser rather than a global visitor count.
 */
export default function VisitorCounter() {
    const value = useSyncExternalStore(
        subscribe,
        readVisitorNumber,
        () => '000000',
    );

    return (
        <span
            className="visitor-counter"
            aria-label={value}
            title={`${value}人目`}
        >
            {Array.from(value).map((digit, index) => (
                <span
                    className="visitor-counter__digit"
                    aria-hidden="true"
                    key={`${index}-${digit}`}
                >
                    {digit}
                </span>
            ))}
        </span>
    );
}
