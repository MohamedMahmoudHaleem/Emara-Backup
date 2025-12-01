import {
    Box,
    Button,
    FormControl,
    FormHelperText,
    Grid,
    type SxProps,
    Typography,
} from "@mui/material";
import { type Accept, useDropzone } from "react-dropzone";
import { type Control, Controller } from "react-hook-form";
import FileCard from "./FileCard";

type FileInputProps = {
  control: Control<any>;
  accept?: Accept;
  type?: string;
  multiple?: boolean;
  disabled?: boolean;
  id: string;
  label?: string;
  errorMessage?: string;
  setDeletedFiles?: (id: number) => void;
  required?: boolean;
};

interface ControllerRendererProps {
  disabled: boolean;
  onChange: any;
  multiple: boolean;
  accept?: Accept;
  label?: string;
  type?: string;
  value: any;
  errorMessage?: string;
  readOnly?: boolean;
  setDeletedFiles?: (id: number) => void;
  required?: boolean;
}

export default function FileInput({
  sx,
  control,
  accept,
  type,
  multiple = false,
  disabled = false,
  id,
  label,
  errorMessage,
  setDeletedFiles,
  required,
}: FileInputProps & { sx?: SxProps }) {
  return (
    <Controller
      name={id}
      control={control}
      defaultValue={multiple ? [] : null}
      render={({ field: { onChange, value, disabled: readOnly } }) => (
        <ControllerRenderer
          sx={sx}
          disabled={disabled}
          onChange={onChange}
          multiple={multiple}
          accept={accept}
          label={label}
          type={type}
          value={value}
          errorMessage={errorMessage}
          readOnly={readOnly}
          setDeletedFiles={setDeletedFiles}
          required={required}
        />
      )}
    />
  );
}

const ControllerRenderer = ({
  sx,
  disabled,
  onChange,
  multiple,
  accept,
  label,
  type,
  value,
  errorMessage,
  readOnly,
  setDeletedFiles,
  required,
}: ControllerRendererProps & { sx?: SxProps }) => {
  const onDrop = (acceptedFiles: File[]) => {
    if (disabled) return;
    onChange(multiple ? acceptedFiles : acceptedFiles[0] || null);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    disabled,
  });

  return (
    <Grid
      container
      sx={{
        my: 2,
        borderColor: "border.main",
        borderRadius: "4px",
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        ...sx,
      }}
    >
      {(multiple ? value?.length > 0 : value) &&
        (!multiple ? (
          <>
            {value && (
              <Grid size={{ xs: 12, md: 6 }}>
                <FileCard
                  file={value}
                  onDelete={() => {
                    if (disabled || readOnly) {
                      return;
                    }
                    onChange(null);
                    if (value?.id && setDeletedFiles) {
                      setDeletedFiles(value?.id);
                    }
                  }}
                  readOnly={disabled || readOnly}
                />
              </Grid>
            )}
          </>
        ) : (
          <>
            {value.length > 0 &&
              value.map((file: any, index: number) => (
                <Grid key={index} size={{ xs: 12, md: 6 }}>
                  <FileCard
                    file={file}
                    readOnly={disabled || readOnly}
                    onDelete={() => {
                      if (disabled || readOnly) {
                        return;
                      }
                      onChange(
                        value?.filter?.((f: any, i: number) =>
                          f?.id ? f?.id !== file?.id : i !== index
                        )
                      );
                      if (file?.id && setDeletedFiles) {
                        setDeletedFiles(file?.id);
                      }
                    }}
                  />
                </Grid>
              ))}
          </>
        ))}
      {(multiple ? !readOnly : !value) && (
        <Grid
          size={{ xs: 12, md: (multiple ? value?.length > 0 : value) ? 6 : 12 }}
          sx={{
            border: "1px dashed",
            borderColor: "border.main",
            borderRadius: "4px",
          }}
        >
          <Box
            {...getRootProps()}
            sx={{
              p: "16px",
              px: 1,
              py: 2,
              backgroundColor: disabled ? "background.secondary" : "inherit",
              pointerEvents: disabled ? "none" : "auto",
            }}
          >
            <Typography sx={{ mb: 1 }}>
              {required && !disabled && !readOnly && (
                <Typography component="span" color="error" mr={0.5}>
                  *
                </Typography>
              )}
              رفع المرفقات {label || type}
            </Typography>

            <input {...getInputProps()} />

            {disabled ? (
              <Typography variant="body2">لا يمكنك رفع الملفات</Typography>
            ) : isDragActive ? (
              <Typography variant="body2">اسحب الملفات هنا</Typography>
            ) : (
              <Box textAlign="start">
                <Typography variant="body2">
                  الحد الأقصى لحجم الملف المسموح به هو 2 ميجابايت، وتشمل الصيغ
                  المدعومة .jpg, .png, .pdf, .doc, .ppt, .svg, .excel, .webp.
                </Typography>
              </Box>
            )}

            <Button sx={{ color: "#fff", backgroundColor: "#0D121C", mt: 2 }}>
              تصفح الملفات
            </Button>
          </Box>
        </Grid>
      )}
      {errorMessage && (
        <FormControl error>
          <FormHelperText>{errorMessage || "هذا الحقل مطلوب"}</FormHelperText>
        </FormControl>
      )}
    </Grid>
  );
};
