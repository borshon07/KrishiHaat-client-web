import type { KeyboardEvent } from "react";

/**
 * On phones and tablets the keyboard's Enter / Go key submits a form as soon as the
 * last field is filled. Block that on touch screens so the user has to tap the
 * submit button. On desktop, Enter still submits the form.
 */
export function blockEnterOnTouch(e: KeyboardEvent<HTMLFormElement>) {
  const target = e.target as HTMLElement;
  if (e.key !== "Enter" || target.tagName !== "INPUT") return;
  if (!window.matchMedia("(pointer: coarse)").matches) return;
  e.preventDefault();
  target.blur(); // close the keyboard
}