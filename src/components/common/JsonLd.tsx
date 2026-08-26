import React from "react";

export function JsonLd({ schema }: { schema: Record<string, any> }) {
  // Sanitize schema string to prevent script tag injection breakout
  const sanitizedJson = JSON.stringify(schema).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: sanitizedJson }}
    />
  );
}
