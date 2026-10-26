import { SvgColor } from "@/Components/SvgColor";
import useToaster from "@/utils/hooks/useSnackbar";
import {
  Box,
  Button,
  CircularProgress,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Tooltip,
} from "@mui/material";
import type { Editor } from "@tiptap/react";
import { useRef, useState } from "react";
import { HEADING_OPTIONS, HIGHLIGHT_COLORS, ICONS_PATH, TEXT_COLORS } from "./constants";
import { LinkDialog } from "./LinkDialog";
import type { RichTextImageUploadResult } from "./types";

const activeStyles = {
  backgroundColor: "rgba(22, 22, 22, 1)",
  color: "#fff",
};

type ToolbarProps = {
  editor: Editor;
  editable: boolean;
  onImageUpload?: (file: File) => Promise<RichTextImageUploadResult>;
};

type ToolbarButtonProps = {
  icon: string;
  label: string;
  isActive?: boolean;
  isDisabled?: boolean;
  onClick: () => void;
};

function ToolbarButton({
  icon,
  label,
  isActive,
  isDisabled,
  onClick,
}: ToolbarButtonProps) {
  return (
    <Tooltip title={label} placement="top">
      <span>
        <IconButton
          onClick={onClick}
          disabled={isDisabled}
          aria-label={label}
          sx={{ width: "32px", height: "32px", ...(isActive ? activeStyles : {}) }}
        >
          <SvgColor width={18} src={`${ICONS_PATH}/${icon}`} />
        </IconButton>
      </span>
    </Tooltip>
  );
}

function ColorSwatch({
  color,
  label,
  onClick,
}: {
  color: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <Box
      component="button"
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      sx={{
        width: 28,
        height: 28,
        borderRadius: "50%",
        backgroundColor: color,
        border: "1px solid #E5E7EB",
        cursor: "pointer",
        p: 0,
        "&:hover": { borderColor: "#161616" },
      }}
    />
  );
}

export function Toolbar({ editor, editable, onImageUpload }: ToolbarProps) {
  const toast = useToaster();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [headingAnchor, setHeadingAnchor] = useState<null | HTMLElement>(null);
  const [textColorAnchor, setTextColorAnchor] = useState<null | HTMLElement>(
    null,
  );
  const [highlightAnchor, setHighlightAnchor] = useState<null | HTMLElement>(
    null,
  );
  const [tableAnchor, setTableAnchor] = useState<null | HTMLElement>(null);
  const [linkDialogOpen, setLinkDialogOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const isDisabled = !editable;

  const currentLinkUrl = editor.getAttributes("link")?.href ?? "";

  const activeHeadingLevel = HEADING_OPTIONS.find((option) =>
    option.level === null
      ? !editor.isActive("heading")
      : editor.isActive("heading", { level: option.level }),
  );

  const headingLabel = activeHeadingLevel?.label ?? HEADING_OPTIONS[0].label;

  const handleImageSelected = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    // Reset the input so the same file can be picked again.
    event.target.value = "";

    if (!file || !onImageUpload) {
      return;
    }

    setIsUploading(true);

    try {
      const { url, id } = await onImageUpload(file);

      editor
        .chain()
        .focus()
        .insertContent({
          type: "image",
          attrs: {
            src: url,
            ...(id !== undefined ? { fileId: String(id) } : {}),
          },
        })
        .run();
    } catch {
      toast.error({
        title: "حدث خطأ غير متوقع",
        msg: "تعذر رفع الصورة. حاول مرة أخرى.",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const applyLink = (url: string) => {
    editor.chain().focus().setLink({ href: url }).run();
    setLinkDialogOpen(false);
  };

  const removeLink = () => {
    editor.chain().focus().unsetLink().run();
    setLinkDialogOpen(false);
  };

  const runTableAction = (action: () => void) => {
    action();
    setTableAnchor(null);
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 0.25,
        borderBottom: 1,
        borderColor: "divider",
        pb: 1,
        px: 1,
      }}
    >
      {/* history */}
      <ToolbarButton
        icon="undo.svg"
        label="تراجع"
        isDisabled={isDisabled || !editor.can().undo()}
        onClick={() => editor.chain().focus().undo().run()}
      />
      <ToolbarButton
        icon="redo.svg"
        label="إعادة"
        isDisabled={isDisabled || !editor.can().redo()}
        onClick={() => editor.chain().focus().redo().run()}
      />

      <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

      {/* block type */}
      <Button
        onClick={(event) => setHeadingAnchor(event.currentTarget)}
        disabled={isDisabled}
        endIcon={
          <SvgColor width={14} src={`${ICONS_PATH}/chevron-down.svg`} />
        }
        sx={{
          minWidth: 0,
          px: 1,
          color: "#161616",
          border: "1px solid #E5E7EB",
          borderRadius: "8px",
          fontSize: 14,
          whiteSpace: "nowrap",
        }}
      >
        {headingLabel}
      </Button>
      <Menu
        anchorEl={headingAnchor}
        open={Boolean(headingAnchor)}
        onClose={() => setHeadingAnchor(null)}
      >
        {HEADING_OPTIONS.map((option) => (
          <MenuItem
            key={option.label}
            selected={option.label === headingLabel}
            onClick={() => {
              if (option.level === null) {
                editor.chain().focus().setParagraph().run();
              } else {
                editor
                  .chain()
                  .focus()
                  .toggleHeading({ level: option.level })
                  .run();
              }

              setHeadingAnchor(null);
            }}
          >
            {option.label}
          </MenuItem>
        ))}
      </Menu>

      <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

      {/* inline marks */}
      <ToolbarButton
        icon="bold.svg"
        label="عريض"
        isActive={editor.isActive("bold")}
        isDisabled={isDisabled}
        onClick={() => editor.chain().focus().toggleBold().run()}
      />
      <ToolbarButton
        icon="italic.svg"
        label="مائل"
        isActive={editor.isActive("italic")}
        isDisabled={isDisabled}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      />
      <ToolbarButton
        icon="underline.svg"
        label="تسطير"
        isActive={editor.isActive("underline")}
        isDisabled={isDisabled}
        onClick={() => editor.chain().focus().toggleUnderline().run()}
      />
      <ToolbarButton
        icon="strike.svg"
        label="خط في المنتصف"
        isActive={editor.isActive("strike")}
        isDisabled={isDisabled}
        onClick={() => editor.chain().focus().toggleStrike().run()}
      />
      <ToolbarButton
        icon="subscript.svg"
        label="نص سفلي"
        isActive={editor.isActive("subscript")}
        isDisabled={isDisabled}
        onClick={() => editor.chain().focus().toggleSubscript().run()}
      />
      <ToolbarButton
        icon="superscript.svg"
        label="نص علوي"
        isActive={editor.isActive("superscript")}
        isDisabled={isDisabled}
        onClick={() => editor.chain().focus().toggleSuperscript().run()}
      />
      <ToolbarButton
        icon="code.svg"
        label="كود"
        isActive={editor.isActive("code")}
        isDisabled={isDisabled}
        onClick={() => editor.chain().focus().toggleCode().run()}
      />

      <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

      {/* colors */}
      <Tooltip title="لون النص" placement="top">
        <span>
          <IconButton
            onClick={(event) => setTextColorAnchor(event.currentTarget)}
            disabled={isDisabled}
            aria-label="لون النص"
            sx={{ width: "32px", height: "32px" }}
          >
            <SvgColor width={18} src={`${ICONS_PATH}/text-color.svg`} />
          </IconButton>
        </span>
      </Tooltip>
      <Menu
        anchorEl={textColorAnchor}
        open={Boolean(textColorAnchor)}
        onClose={() => setTextColorAnchor(null)}
      >
        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(4, 28px)", gap: 1 }}>
          {TEXT_COLORS.map((color) => (
            <ColorSwatch
              key={color.value}
              color={color.value}
              label={color.label}
              onClick={() => {
                editor.chain().focus().setColor(color.value).run();
                setTextColorAnchor(null);
              }}
            />
          ))}
        </Box>
        <Divider />
        <MenuItem
          onClick={() => {
            editor.chain().focus().unsetColor().run();
            setTextColorAnchor(null);
          }}
        >
          بدون لون
        </MenuItem>
      </Menu>

      <Tooltip title="لون التمييز" placement="top">
        <span>
          <IconButton
            onClick={(event) => setHighlightAnchor(event.currentTarget)}
            disabled={isDisabled}
            aria-label="لون التمييز"
            sx={{ width: "32px", height: "32px" }}
          >
            <SvgColor width={18} src={`${ICONS_PATH}/highlight.svg`} />
          </IconButton>
        </span>
      </Tooltip>
      <Menu
        anchorEl={highlightAnchor}
        open={Boolean(highlightAnchor)}
        onClose={() => setHighlightAnchor(null)}
      >
        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(4, 28px)", gap: 1 }}>
          {HIGHLIGHT_COLORS.map((color) => (
            <ColorSwatch
              key={color.value}
              color={color.value}
              label={color.label}
              onClick={() => {
                editor
                  .chain()
                  .focus()
                  .setHighlight({ color: color.value })
                  .run();
                setHighlightAnchor(null);
              }}
            />
          ))}
        </Box>
        <Divider />
        <MenuItem
          onClick={() => {
            editor.chain().focus().unsetHighlight().run();
            setHighlightAnchor(null);
          }}
        >
          بدون تمييز
        </MenuItem>
      </Menu>

      <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

      {/* alignment */}
      <ToolbarButton
        icon="align-right.svg"
        label="محاذاة يمين"
        isActive={editor.isActive({ textAlign: "right" })}
        isDisabled={isDisabled}
        onClick={() => editor.chain().focus().setTextAlign("right").run()}
      />
      <ToolbarButton
        icon="align-center.svg"
        label="توسيط"
        isActive={editor.isActive({ textAlign: "center" })}
        isDisabled={isDisabled}
        onClick={() => editor.chain().focus().setTextAlign("center").run()}
      />
      <ToolbarButton
        icon="align-left.svg"
        label="محاذاة يسار"
        isActive={editor.isActive({ textAlign: "left" })}
        isDisabled={isDisabled}
        onClick={() => editor.chain().focus().setTextAlign("left").run()}
      />
      <ToolbarButton
        icon="align-justify.svg"
        label="ضبط"
        isActive={editor.isActive({ textAlign: "justify" })}
        isDisabled={isDisabled}
        onClick={() => editor.chain().focus().setTextAlign("justify").run()}
      />

      <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

      {/* lists */}
      <ToolbarButton
        icon="bullet-list.svg"
        label="قائمة نقطية"
        isActive={editor.isActive("bulletList")}
        isDisabled={isDisabled}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      />
      <ToolbarButton
        icon="numbered-list.svg"
        label="قائمة مرقمة"
        isActive={editor.isActive("orderedList")}
        isDisabled={isDisabled}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      />
      <ToolbarButton
        icon="checklist.svg"
        label="قائمة مهام"
        isActive={editor.isActive("taskList")}
        isDisabled={isDisabled}
        onClick={() => editor.chain().focus().toggleTaskList().run()}
      />

      <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

      {/* blocks */}
      <ToolbarButton
        icon="quote.svg"
        label="اقتباس"
        isActive={editor.isActive("blockquote")}
        isDisabled={isDisabled}
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
      />
      <ToolbarButton
        icon="file-icon.svg"
        label="كتلة كود"
        isActive={editor.isActive("codeBlock")}
        isDisabled={isDisabled}
        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
      />
      <ToolbarButton
        icon="horizontal-rule.svg"
        label="خط فاصل"
        isDisabled={isDisabled}
        onClick={() => editor.chain().focus().setHorizontalRule().run()}
      />
      <ToolbarButton
        icon="line-break.svg"
        label="سطر جديد"
        isDisabled={isDisabled}
        onClick={() => editor.chain().focus().setHardBreak().run()}
      />

      <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

      {/* links & media */}
      <ToolbarButton
        icon="link.svg"
        label="إضافة رابط"
        isActive={editor.isActive("link")}
        isDisabled={isDisabled}
        onClick={() => setLinkDialogOpen(true)}
      />
      <ToolbarButton
        icon="unlink.svg"
        label="إزالة الرابط"
        isDisabled={isDisabled || !editor.isActive("link")}
        onClick={() => editor.chain().focus().unsetLink().run()}
      />
      {onImageUpload ? (
        <>
          <Tooltip title="إدراج صورة" placement="top">
            <span>
              <IconButton
                onClick={() => fileInputRef.current?.click()}
                disabled={isDisabled || isUploading}
                aria-label="إدراج صورة"
                sx={{ width: "32px", height: "32px" }}
              >
                {isUploading ? (
                  <CircularProgress size={16} />
                ) : (
                  <SvgColor width={18} src={`${ICONS_PATH}/image.svg`} />
                )}
              </IconButton>
            </span>
          </Tooltip>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handleImageSelected}
          />
        </>
      ) : null}

      <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

      {/* tables */}
      <Tooltip title="جدول" placement="top">
        <span>
          <IconButton
            onClick={(event) => setTableAnchor(event.currentTarget)}
            disabled={isDisabled}
            aria-label="جدول"
            sx={{ width: "32px", height: "32px" }}
          >
            <SvgColor width={18} src={`${ICONS_PATH}/table.svg`} />
          </IconButton>
        </span>
      </Tooltip>
      <Menu
        anchorEl={tableAnchor}
        open={Boolean(tableAnchor)}
        onClose={() => setTableAnchor(null)}
      >
        <MenuItem
          onClick={() =>
            runTableAction(() =>
              editor
                .chain()
                .focus()
                .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
                .run(),
            )
          }
        >
          إدراج جدول
        </MenuItem>
        <MenuItem
          disabled={!editor.can().addRowBefore()}
          onClick={() => runTableAction(() => editor.chain().focus().addRowBefore().run())}
        >
          إضافة صف أعلى
        </MenuItem>
        <MenuItem
          disabled={!editor.can().addRowAfter()}
          onClick={() => runTableAction(() => editor.chain().focus().addRowAfter().run())}
        >
          إضافة صف أسفل
        </MenuItem>
        <MenuItem
          disabled={!editor.can().addColumnBefore()}
          onClick={() =>
            runTableAction(() => editor.chain().focus().addColumnBefore().run())
          }
        >
          إضافة عمود قبل
        </MenuItem>
        <MenuItem
          disabled={!editor.can().addColumnAfter()}
          onClick={() =>
            runTableAction(() => editor.chain().focus().addColumnAfter().run())
          }
        >
          إضافة عمود بعد
        </MenuItem>
        <MenuItem
          disabled={!editor.can().deleteRow()}
          onClick={() => runTableAction(() => editor.chain().focus().deleteRow().run())}
        >
          حذف الصف
        </MenuItem>
        <MenuItem
          disabled={!editor.can().deleteColumn()}
          onClick={() =>
            runTableAction(() => editor.chain().focus().deleteColumn().run())
          }
        >
          حذف العمود
        </MenuItem>
        <MenuItem
          disabled={!editor.can().mergeCells()}
          onClick={() => runTableAction(() => editor.chain().focus().mergeCells().run())}
        >
          دمج الخلايا
        </MenuItem>
        <MenuItem
          disabled={!editor.can().splitCell()}
          onClick={() => runTableAction(() => editor.chain().focus().splitCell().run())}
        >
          فصل الخلايا
        </MenuItem>
        <MenuItem
          disabled={!editor.can().toggleHeaderRow()}
          onClick={() =>
            runTableAction(() => editor.chain().focus().toggleHeaderRow().run())
          }
        >
          ترويسة الجدول
        </MenuItem>
        <Divider />
        <MenuItem
          disabled={!editor.can().deleteTable()}
          onClick={() => runTableAction(() => editor.chain().focus().deleteTable().run())}
        >
          حذف الجدول
        </MenuItem>
      </Menu>

      <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

      <ToolbarButton
        icon="clear-format.svg"
        label="إزالة التنسيق"
        isDisabled={isDisabled}
        onClick={() =>
          editor.chain().focus().unsetAllMarks().clearNodes().run()
        }
      />

      <LinkDialog
        open={linkDialogOpen}
        initialUrl={currentLinkUrl}
        onClose={() => setLinkDialogOpen(false)}
        onSubmit={applyLink}
        onRemove={removeLink}
      />
    </Box>
  );
}
