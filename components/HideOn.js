'use client';

import { usePathname } from 'next/navigation';

/** Renders children everywhere except under the given path prefix(es). */
export default function HideOn({ prefix, children }) {
  const path = usePathname();
  return [].concat(prefix).some((p) => path.startsWith(p)) ? null : children;
}
