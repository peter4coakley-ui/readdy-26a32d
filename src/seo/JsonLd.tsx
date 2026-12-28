import { useEffect } from "react";
import { buildPageSchema, type SchemaKind } from "./schema";
import { resolveOrigin } from "./site";

type JsonLdProps = {
  kind: SchemaKind;
  id?: string;
};

export default function JsonLd({ kind, id }: JsonLdProps) {
  const json = JSON.stringify(buildPageSchema(kind, resolveOrigin()));
  const scriptId = id ?? `jpi-${kind}-jsonld`;

  useEffect(() => {
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = scriptId;
    script.textContent = json;
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, [json, scriptId]);

  return null;
}