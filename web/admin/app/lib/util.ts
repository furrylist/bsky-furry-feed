import type { ProfileViewDetailed } from "@atproto/api/dist/client/types/app/bsky/actor/defs";

export type ProfileViewMinimal = Pick<ProfileViewDetailed, "displayName"> &
  Pick<ProfileViewDetailed, "description"> &
  Pick<ProfileViewDetailed, "handle"> &
  Pick<ProfileViewDetailed, "followsCount">;

export function addSISuffix(number?: number) {
  number = number || 0;

  const suffixes = ["", "K", "M"];
  const order = Math.floor(Math.log10(number) / 3);

  for (let i = 0; i < order; i++) {
    number = number / 1000;
  }

  return `${Math.round(number * 100) / 100}${suffixes[order] || ""}`;
}

export function matchTerms(
  terms: (string | RegExp)[],
  haystack: string
): boolean {
  for (const term of terms) {
    if (
      typeof term === "object" ? haystack.match(term) : haystack.includes(term)
    ) {
      return true;
    }
  }

  return false;
}

export function chunk<T>(a: Array<T>, max: number): Array<Array<T>> {
  const result = [];
  for (let i = 0; i < a.length; i += max) {
    result.push(a.slice(i, i + max));
  }
  return result;
}

export function onDocumentEvent<K extends keyof DocumentEventMap>(
  type: K,
  listener: (this: Document, ev: DocumentEventMap[K]) => any,
  options?: boolean | AddEventListenerOptions
): void {
  onMounted(() => {
    document.addEventListener(type, listener, options);
  });
  onBeforeUnmount(() => {
    document.removeEventListener(type, listener);
  });
}

export function shouldHandleKeypress(e: KeyboardEvent): boolean {
  return (
    !e.metaKey &&
    !e.altKey &&
    !e.ctrlKey &&
    !e.shiftKey &&
    !document.querySelector(":focus")
  );
}
