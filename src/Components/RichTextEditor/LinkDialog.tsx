import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from "@mui/material";
import { useEffect, useState } from "react";

type LinkDialogProps = {
  open: boolean;
  /** The url of the link applied to the current selection, if any. */
  initialUrl?: string;
  onClose: () => void;
  onSubmit: (url: string) => void;
  onRemove: () => void;
};

export function LinkDialog({
  open,
  initialUrl = "",
  onClose,
  onSubmit,
  onRemove,
}: LinkDialogProps) {
  const [url, setUrl] = useState(initialUrl);

  useEffect(() => {
    if (open) {
      setUrl(initialUrl);
    }
  }, [open, initialUrl]);

  const handleSubmit = () => {
    const value = url.trim();

    if (!value) {
      return;
    }

    onSubmit(value);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>إضافة رابط</DialogTitle>

      <DialogContent>
        <TextField
          autoFocus
          fullWidth
          margin="dense"
          label="عنوان الرابط"
          placeholder="https://example.com"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              handleSubmit();
            }
          }}
        />
      </DialogContent>

      <DialogActions sx={{ justifyContent: "space-between" }}>
        {initialUrl ? (
          <Button onClick={onRemove} color="error">
            إزالة الرابط
          </Button>
        ) : (
          <span />
        )}

        <Stack gap={1} direction="row">
          <Button onClick={onClose}>إلغاء</Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={!url.trim()}
          >
            تطبيق
          </Button>
        </Stack>
      </DialogActions>
    </Dialog>
  );
}
