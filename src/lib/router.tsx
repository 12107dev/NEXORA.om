import { useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from 'react';

/**
 * A tiny path router — the site only has a handful of routes
 * (home, privacy, terms, 404), so a full routing library isn't needed.
 */
const EVENT = 'nexora:navigate';

export function navigate(to: string) {
  const url = new URL(to, window.location.origin);
  window.history.pushState({}, '', url.pathname + url.search + url.hash);
  window.dispatchEvent(new Event(EVENT));
  if (url.hash) {
    requestAnimationFrame(() => scrollToId(url.hash.slice(1)));
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }
}

export function usePathname() {
  const [path, setPath] = useState(() => window.location.pathname);
  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener('popstate', update);
    window.addEventListener(EVENT, update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener(EVENT, update);
    };
  }, []);
  return path;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  // Move focus for keyboard and screen-reader users without a second jump.
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  (el as HTMLElement).focus({ preventScroll: true });
  return true;
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/**
 * Internal link: handles in-page anchors (#section) with smooth scrolling,
 * cross-page anchors (/#section) and client-side page changes (/privacy).
 */
export function Link({ href, onClick, ...rest }: LinkProps) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    if (/^(https?:|mailto:|tel:)/.test(href)) return;
    e.preventDefault();
    const url = new URL(href, window.location.origin);
    const samePage = url.pathname === window.location.pathname;
    if (samePage && url.hash) {
      const id = url.hash.slice(1);
      window.history.replaceState({}, '', url.hash);
      scrollToId(id);
    } else {
      navigate(href);
    }
  };
  return <a href={href} onClick={handle} {...rest} />;
}
