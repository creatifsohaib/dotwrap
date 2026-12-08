'use client';

import { usePathname } from 'next/navigation';

/** Renders children everywhere except under the given path prefix. */
export default function HideOn({ prefix, children }) {
  return usePathname().startsWith(prefix) ? null : children;
}
