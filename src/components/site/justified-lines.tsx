export function JustifiedLines({ lines, ratios, accentIndex }: { lines: readonly string[]; ratios: readonly number[]; accentIndex?: number }) {
  return lines.map((line, index) => <span key={index} className={`ln${index === accentIndex ? " acc" : ""}`} style={{ fontSize: `${ratios[index]}em` }}><span>{line}</span></span>);
}
