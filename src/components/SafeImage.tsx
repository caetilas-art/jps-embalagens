'use client';

import Image, { type ImageProps } from 'next/image';
import { useState, type ReactNode } from 'react';

/**
 * next/image com fallback: se a foto não carregar, mostra `fallback` (SVG/gradiente) no lugar.
 * Assim nenhuma imagem aparece quebrada.
 */
export default function SafeImage({ fallback, ...props }: ImageProps & { fallback: ReactNode }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;
  return <Image {...props} alt={props.alt} onError={() => setFailed(true)} />;
}
