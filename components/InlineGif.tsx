import type { ImgHTMLAttributes } from 'react';

type InlineGifProps = Omit<
    ImgHTMLAttributes<HTMLImageElement>,
    'height' | 'width'
>;

// Transplanted from hara-brog/resources/js/components/inline-gif.tsx
// (cn() helper inlined; no clsx/tailwind-merge dependency).
export default function InlineGif({
    alt = '',
    className,
    ...props
}: InlineGifProps) {
    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            {...props}
            alt={alt}
            aria-hidden={alt === '' ? true : undefined}
            className={[
                'inline-block size-[1em] shrink-0 object-contain align-[-0.12em] [image-rendering:pixelated]',
                className,
            ]
                .filter(Boolean)
                .join(' ')}
            width="16"
            height="16"
            draggable={false}
        />
    );
}
