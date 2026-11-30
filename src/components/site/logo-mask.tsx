import type { CSSProperties } from "react";

export type LogoName = "qabit" | "krimda" | "soaint" | "aws" | "azure" | "gcp" | "tf" | "gh" | "gl" | "iac";
const ratios: Record<LogoName, string> = { qabit: "170/45", krimda: "236/39", soaint: "254/74", aws: "304/182", azure: "1", gcp: "1", tf: "1", gh: "1", gl: "1", iac: "741/160" };
export function LogoMask({ name, height, label, className = "" }: { name: LogoName; height?: number; label?: string; className?: string }) {
  const style = { aspectRatio: ratios[name], ...(height ? { "--h": `${height}px` } : {}) } as CSSProperties;
  return <i className={`lg m-${name} ${className}`} style={style} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} />;
}
