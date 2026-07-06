import { useEffect } from "react";
import { BRAND_NAME } from "../../constants/site";

export default function PageMeta({ title, description }) {
  useEffect(() => {
    document.title = `${title} | ${BRAND_NAME}`;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, [description, title]);

  return null;
}
