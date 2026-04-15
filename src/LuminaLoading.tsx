'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { SequenceKey } from './sequence';

interface LuminaLoadingProps {
  type?: SequenceKey;
  speed?: number;
  chars?: string[];
  color?: string;
  fallback?: React.ReactNode;
}

export function LuminaLoading({
  type = 'claude',
  speed = 180,
  chars,
  color,
  fallback = null,
}: LuminaLoadingProps) {
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    import('./Lumina');
    setMounted(true);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (type) el.setAttribute('type', type);
    el.setAttribute('speed', String(speed));
    if (chars) el.setAttribute('chars', JSON.stringify(chars));
    if (color) el.setAttribute('color', color);
  }, [type, speed, chars, color]);

  if (!mounted) {
    return fallback as React.ReactElement | null;
  }

  return React.createElement('lumina-loading', { ref });
}