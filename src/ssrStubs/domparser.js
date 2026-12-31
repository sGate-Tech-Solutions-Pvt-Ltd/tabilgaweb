/*
 * SSR stand-in for the browser's DOMParser (src/entry-server.jsx polyfills
 * globalThis.DOMParser with this). linkedom's own DOMParser.parseFromString
 * leaves `documentElement` null for input with no <html>/<body> wrapper of
 * its own (plain text, or just entities) — unlike a real browser, which
 * always synthesizes the full document — and every call site here
 * (wp.js's decodeHtml, AboutCompany/Arenda/Kontakty/WpPage/CharityDetails'
 * Elementor-content parsing) expects `documentElement`/`body` to always
 * exist. Always wrapping the input first keeps that guarantee; none of
 * those call sites ever pass a full document of their own, only fragments.
 */
import { DOMParser as LinkedomDOMParser } from "linkedom";

const inner = new LinkedomDOMParser();

export class DOMParser {
  parseFromString(html, type) {
    return inner.parseFromString(`<html><body>${html}</body></html>`, type);
  }
}
