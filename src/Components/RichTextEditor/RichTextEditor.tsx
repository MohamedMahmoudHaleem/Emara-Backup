import { Box, IconButton } from "@mui/material";
import { EditorContent, useEditor, type Content } from "@tiptap/react";
import { useEffect } from "react";

import Underline from "@tiptap/extension-underline";
import { Placeholder } from "@tiptap/extensions/placeholder";
import StarterKit from "@tiptap/starter-kit";

import { SvgColor } from "@/Components/SvgColor";

type RichTextEditorProps = {
  value?: string;
  initialContent?: Content;
  onChange?: (value: string) => void;
  minHeight?: number;
  editable?: boolean;
  placeholderText?: string;
};

const activeStyles = {
  backgroundColor: "rgba(22, 22, 22, 1)",
  color: "#fff",
};

export function RichTextEditor({
  value,
  initialContent,
  onChange,
  minHeight = 100,
  editable = true,
  placeholderText = "الوصف العام للإستبيان",
}: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Placeholder.configure({
        placeholder: placeholderText,
        emptyEditorClass: "is-editor-empty",
      }),
    ],
    content: value ?? initialContent,
    editable,
    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML());
    },
    editorProps: {
      attributes: {
        style: `min-height: ${minHeight}px; border: none; padding: 12px; outline: none;`,
        class: "tiptap-editor", // Helps styling placeholder
      },
    },
  });

  // Update editable status
  useEffect(() => {
    editor?.setEditable(editable);
  }, [editable, editor]);

  // Sync external value → editor
  useEffect(() => {
    if (!editor || value === undefined) return;
    if (value !== editor.getHTML()) {
      editor.commands.setContent(value);
    }
  }, [value, editor]);

  if (!editor) return null;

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
      <Box sx={{ borderBottom: 1, borderColor: "divider", pb: 1, px: 1 }}>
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
