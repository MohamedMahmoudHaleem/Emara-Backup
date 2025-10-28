import DOMPurify from "dompurify";
import MarkdownToJsx from "markdown-to-jsx";
import { useMemo } from "react";

export default function Markdown({ value }: { value: string }) {
  const sanitizedMarkdown = useMemo(
    () =>
      DOMPurify.sanitize(value || "", {
        ADD_ATTR: ["src"],
      }),
    [value]
  );

  return (
    <MarkdownToJsx
      options={{
        overrides: {
          a: {
            component: (props) => <a style={{ color: "#5d6fff" }} {...props} />,
          },
          h1: {
            component: (props) => (
              <h1 style={{ fontSize: "18px", fontWeight: "bold" }} {...props} />
            ),
          },
          h2: {
            component: (props) => (
              <h2 style={{ fontSize: "16px", fontWeight: "bold" }} {...props} />
            ),
          },
          p: {
            component: (props) => <p style={{ margin: "10px 0" }} {...props} />,
          },
          strong: {
            component: (props) => (
              <strong style={{ fontWeight: "bold" }} {...props} />
            ),
          },
          em: {
            component: (props) => (
              <em style={{ fontStyle: "italic" }} {...props} />
            ),
          },
          img: {
            component: (props) => (
              <img
                {...props}
                style={{ maxWidth: "100%", height: "auto" }}
                alt={props.alt || ""}
              />
            ),
          },
        },
      }}
    >
      {sanitizedMarkdown}
    </MarkdownToJsx>
  );
}
