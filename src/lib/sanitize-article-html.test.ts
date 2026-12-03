import { describe, expect, it } from "vitest";
import { sanitizeArticleHtml } from "./sanitize-article-html";

describe("sanitizeArticleHtml", () => {
  it("keeps editorial markup", () => {
    const html = '<h2>Title</h2><p>Text <strong>here</strong>.</p><a href="https://example.com">Source</a>';
    expect(sanitizeArticleHtml(html)).toBe(html);
  });

  it("removes scripts, event handlers and unsafe URLs", () => {
    const html = [
      "<script>alert(1)</script>",
      '<p onclick="alert(1)">Safe</p>',
      '<a href="javascript:alert(1)">Bad</a>',
      '<img src="data:image/svg+xml,&lt;svg onload=alert(1)&gt;" alt="Bad image">',
    ].join("");
    expect(sanitizeArticleHtml(html)).toBe('<p>Safe</p><a>Bad</a><img alt="Bad image">');
  });

  it("removes attributes that open a new browsing context", () => {
    const html = '<a href="https://example.com" target="_blank">External</a>';
    expect(sanitizeArticleHtml(html)).toBe('<a href="https://example.com">External</a>');
  });
});
