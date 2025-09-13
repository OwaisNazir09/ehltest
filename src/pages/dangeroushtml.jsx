import React, { useMemo } from "react";
import DOMPurify from "dompurify";

export default function HtmlDescription({ html }) {
  const cleanHtml = useMemo(() => {
    if (!html || typeof html !== "string") return "";

    // quick pre-clean to remove obvious MS Word cruft
    const pre = html
      .replace(/<!--[\s\S]*?-->/g, "")       // remove comments
      .replace(/class="[^"]*"/g, "")         // remove classes
      .replace(/style="[^"]*"/g, "")         // remove inline styles
      .replace(/<\/?span[^>]*>/gi, "")       // remove span tags
      .replace(/<\/?font[^>]*>/gi, "")       // remove font tags
      .replace(/<o:p>.*?<\/o:p>/gi, "")      // remove o:p
      .replace(/\s*mso-[^:;"]+:[^;"]+;?/gi, ""); // remove mso: styles

    // sanitize and allow only safe tags/attrs you need
    return DOMPurify.sanitize(pre, {
      ALLOWED_TAGS: [
        "p","br","b","i","u","strong","em",
        "ul","ol","li","a","h1","h2","h3","table","thead","tbody","tr","td","th","img"
      ],
      ALLOWED_ATTR: ["href","target","rel","src","alt","title"]
    });
  }, [html]);

  if (!cleanHtml) return null;

  return (
    <div
      className="heading-desc"
      dangerouslySetInnerHTML={{ __html: cleanHtml }}
    />
  );
}
