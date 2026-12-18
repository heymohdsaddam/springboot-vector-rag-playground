import { useState } from 'react';
import { createFallbackPoster } from '../utils/poster.js';

export default function Poster({
    movie,
    className,
    lazy = false
}) {

    const [failed, setFailed] = useState(false);

    return (
        <img
            className={className}
            src={
                failed || !movie.poster?.trim()
                    ? createFallbackPoster(movie.title)
                    : movie.poster
            }
            alt={`${movie.title} poster`}
            loading={lazy ? 'lazy' : undefined}
            onError={failed ? undefined : () => setFailed(true)}
        />
    );
}