import { Box, IconButton } from "@mui/material";
import Underline from "@tiptap/extension-underline";
import {
  EditorContent,
  useEditor,
  type Content,
  type Extensions,
} from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useEffect, useMemo } from "react";

import { SvgColor } from "@/Components/SvgColor";

type RichTextEditorProps = {
  value?: string;
  initialContent?: Content;
  onChange?: (value: string) => void;
  extensions?: Extensions;
  minHeight?: number;
  editable?: boolean;
};

const activeStyles = {
  backgroundColor: "rgba(22, 22, 22, 1)",
  color: "#fff",
};

export function RichTextEditor({
  value,
  initialContent,
  onChange,
  extensions,
  minHeight = 100,
  editable = true,
}: RichTextEditorProps) {
  const resolvedExtensions = useMemo(() => {
    if (extensions && extensions.length > 0) {
      return extensions;
    }

    return [StarterKit, Underline];
  }, [extensions]);

  const editor = useEditor({
    extensions: resolvedExtensions,
    content: value ?? initialContent,
    editable,
    onUpdate: ({ editor }) => {
      if (!onChange) {
        return;
      }

      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        style: `min-height: ${minHeight}px; border: none; padding: 12px;`,
      },
    },
  });

  useEffect(() => {
    if (!editor) {
      return;
    }

    editor.setEditable(editable);
  }, [editable, editor]);

  useEffect(() => {
    if (!editor) {
      return;
    }

    if (value === undefined) {
      return;
    }

    const currentContent = editor.getHTML();
    if (currentContent === value) {
      return;
    }

    editor.commands.setContent(value);
  }, [editor, value]);

  if (!editor) {
    return null;
  }

  const buttons = [
    {
      key: "orderedList",
      icon: "/assets/images/icons/numbered-list.svg",
      handler: () => editor.chain().focus().toggleOrderedList().run(),
    },
    {
      key: "bulletList",
      icon: "/assets/images/icons/bullet-list.svg",
      handler: () => editor.chain().focus().toggleBulletList().run(),
    },
    {
      key: "codeBlock",
      icon: "/assets/images/icons/file-icon.svg",
      handler: () => editor.chain().focus().toggleCodeBlock().run(),
    },
    {
      key: "underline",
      icon: "/assets/images/icons/underline.svg",
      handler: () => editor.chain().focus().toggleUnderline().run(),
    },
    {
      key: "italic",
      icon: "/assets/images/icons/italic.svg",
      handler: () => editor.chain().focus().toggleItalic().run(),
    },
    {
      key: "bold",
      icon: "/assets/images/icons/bold.svg",
      handler: () => editor.chain().focus().toggleBold().run(),
    },
  ];

  return (
    <Box
      sx={{
        border: "1px solid rgba(229, 231, 235, 1)",
        borderRadius: "8px",
        mt: 2,
      }}
    >
      <Box
        sx={{
          borderBottom: 1,
          borderColor: "divider",
          pb: 1,
          px: 1,
        }}
      >
        {buttons.map(({ key, icon, handler }) => (
          <IconButton
            key={key}
            onClick={handler}
            sx={editor.isActive(key) ? activeStyles : undefined}
            disabled={!editable}
          >
            <SvgColor width={18} src={icon} />
          </IconButton>
        ))}
      </Box>
      <EditorContent editor={editor} style={{ minHeight }} />
    </Box>
  );
}
