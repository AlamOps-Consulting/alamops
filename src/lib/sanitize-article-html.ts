import { FilterXSS, type IWhiteList } from "xss";

function isAllowedUrl(tag: string, value: string): boolean {
  const url = value.trim().toLowerCase();
  const relativeOrWebUrl =
    url.startsWith("https://") ||
    url.startsWith("http://") ||
    url.startsWith("/") ||
    url.startsWith("./") ||
    url.startsWith("../") ||
    url.startsWith("#");

  return relativeOrWebUrl || (tag === "a" && (url.startsWith("mailto:") || url.startsWith("tel:")));
}

const whiteList: IWhiteList = {
  p: [],
  br: [],
  h2: [],
  h3: [],
  h4: [],
  strong: [],
  em: [],
  b: [],
  i: [],
  u: [],
  ul: [],
  ol: [],
  li: [],
  blockquote: [],
  code: [],
  pre: [],
  hr: [],
  a: ["href", "title"],
  img: ["src", "alt", "width", "height", "loading"],
  figure: [],
  figcaption: [],
};

const filter = new FilterXSS({
  whiteList,
  onTagAttr(tag, name, value, isWhiteAttr) {
    if (isWhiteAttr && (name === "href" || name === "src")) {
      if (!isAllowedUrl(tag, value)) {
        return "";
      }
    }
  },
  stripIgnoreTag: true,
  stripIgnoreTagBody: ["script", "style", "iframe", "object", "embed", "noscript"],
  css: false,
});

export function sanitizeArticleHtml(html: string): string {
  return filter.process(html);
}
