import { Box } from "@mui/material";
import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import { useEffect, useMemo, useRef } from "react";

import { Color } from "@tiptap/extension-color";
import { Highlight } from "@tiptap/extension-highlight";
import { Image } from "@tiptap/extension-image";
import { TaskItem, TaskList } from "@tiptap/extension-list";
import { Subscript } from "@tiptap/extension-subscript";
import { Superscript } from "@tiptap/extension-superscript";
import { Table, TableCell, TableHeader, TableRow } from "@tiptap/extension-table";
import { TextAlign } from "@tiptap/extension-text-align";
import { TextStyle } from "@tiptap/extension-text-style";
import { Placeholder } from "@tiptap/extensions";
import StarterKit from "@tiptap/starter-kit";

import { Toolbar } from "./Toolbar";
import type { RichTextEditorProps } from "./types";

/**
 * The image extension keeps the id of the uploaded file so the file can be
 * removed from the storage when the image is deleted from the editor.
 */
const ImageWithFileId = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      fileId: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-file-id"),
        renderHTML: (attributes) =>
          attributes.fileId ? { "data-file-id": attributes.fileId } : {},
      },
    };
  },
});

export function RichTextEditor({
  value,
  initialContent,
  onChange,
  minHeight = 100,
  editable = true,
  placeholderText = "الوصف العام للإستبيان",
  showToolbar = true,
  onImageUpload,
  onImageDelete,
  boxSx,
  padding = "12px",
}: RichTextEditorProps) {
  /** The images currently in the document, mapped by their file id. */
  const trackedImagesRef = useRef<Map<string, string>>(new Map());

  /**
   * The live editor instance. `useEditor` returns an instance that can be
   * destroyed while the tree is hidden by a suspense boundary (the editor is
   * then recreated), so the instance that is currently alive is kept in a ref
   * and always checked before it is used.
   */
  const editorRef = useRef<Editor | null>(null);

  const extensions = useMemo(
    () => [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
        link: {
          openOnClick: false,
          autolink: true,
          defaultProtocol: "https",
          HTMLAttributes: {
            rel: "noopener noreferrer nofollow",
            target: "_blank",
          },
        },
      }),
      Placeholder.configure({
        placeholder: placeholderText,
        emptyEditorClass: "is-editor-empty",
      }),
      TextStyle,
      Color,
      Highlight.configure({ multicolor: true }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
        alignments: ["right", "center", "left", "justify"],
      }),
      Subscript,
      Superscript,
      TaskList,
      TaskItem.configure({ nested: true }),
      ImageWithFileId.configure({
        allowBase64: false,
        HTMLAttributes: { class: "editor-image" },
      }),
      Table.configure({ resizable: true }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    // The extensions are built once: rebuilding them recreates the editor.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const collectImages = (
    editorInstance: NonNullable<ReturnType<typeof useEditor>>,
  ) => {
    const images = new Map<string, string>();

    editorInstance.state.doc.descendants((node) => {
      if (node.type.name !== "image") {
        return;
      }

      const fileId = node.attrs.fileId;

      if (fileId) {
        images.set(String(fileId), node.attrs.src ?? "");
      }
    });

    return images;
  };

  const editor = useEditor({
    extensions,
    content: value ?? initialContent,
    editable,
    onCreate: ({ editor: editorInstance }) => {
      // Called again when the editor is recreated after a suspense replay.
      editorRef.current = editorInstance;
    },
    onUpdate: ({ editor: editorInstance }) => {
      // Never read the content of a destroyed instance (its schema is null).
      if (editorInstance.isDestroyed) return;

      onChange?.(editorInstance.getHTML());

      const currentImages = collectImages(editorInstance);

      trackedImagesRef.current.forEach((_src, fileId) => {
        if (!currentImages.has(fileId)) {
          onImageDelete?.(fileId);
        }
      });

      trackedImagesRef.current = currentImages;
    },
    editorProps: {
      attributes: {
        style: `min-height: ${minHeight}px; border: none; padding: ${padding}; outline: none;`,
        class: "tiptap-editor", // Helps styling placeholder
      },
    },
  });

  // Update editable status
  useEffect(() => {
    editor?.setEditable(editable);
  }, [editable, editor]);

  // Always keep the ref pointing to the instance that is rendered right now.
  useEffect(() => {
    if (editor && !editor.isDestroyed) {
      editorRef.current = editor;
    }
  }, [editor]);

  // Sync external value → editor
  useEffect(() => {
    const editorInstance = editorRef.current;

    if (!editorInstance || editorInstance.isDestroyed || value === undefined) {
      return;
    }

    if (value !== editorInstance.getHTML()) {
      editorInstance.commands.setContent(value);
    }

    // The images of the current content have to be tracked as well.
    trackedImagesRef.current = collectImages(editorInstance);
  }, [value, editor]);

  if (!editor) return null;

  return (
    <Box
      sx={{
        border: "1px solid rgba(229, 231, 235, 1)",
        borderRadius: "8px",
        mt: 2,
        ...boxSx,
      }}
    >
      {showToolbar ? (
        <Toolbar
          editor={editor}
          editable={editable}
          onImageUpload={onImageUpload}
        />
      ) : null}

      <EditorContent editor={editor} style={{ minHeight }} />
    </Box>
  );
}
