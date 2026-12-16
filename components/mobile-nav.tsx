"use client";

import { useRef } from "react";
import { Menu } from "lucide-react";

export function MobileNav({ items }: { items: readonly (readonly [string, string])[] }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const close = () => { if (menu.current) menu.current.open = false; };
  return <details ref={menu} className="mobile-nav" onKeyDown={(event) => {
    if (event.key === "Escape" && menu.current?.open) {
      close();
      trigger.current?.focus();
    }
  }}>
    <summary ref={trigger} aria-label="Mobile navigation"><Menu size={22} aria-hidden="true" /></summary>
    <nav aria-label="Mobile navigation">
      {items.map(([label, id]) => <a key={id} href={`/#${id}`} onClick={close}>{label}</a>)}
      <a href="/#inquiry" onClick={close}>Start a project</a>
    </nav>
  </details>;
}
