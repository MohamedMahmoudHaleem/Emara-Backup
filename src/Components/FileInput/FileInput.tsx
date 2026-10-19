import {
  Box,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  type SxProps,
  Typography,
} from "@mui/material";
import { type ReactNode } from "react";
import { type Accept, useDropzone } from "react-dropzone";
import { type Control, Controller } from "react-hook-form";
import { SvgColor } from "../SvgColor/SvgColor";
import FileCard from "./FileCard";

const getDefaultHint = (size: number = 2) =>
  `الحد الأقصى لحجم الملف المسموح به هو ${size} ميجابايت`;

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
  /** Overrides the default size/format line under the drop zone title. */
  hint?: ReactNode;
  maxFileSize?: number;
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
  hint?: ReactNode;
  maxFileSize?: number;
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
  hint,
  maxFileSize,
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
          hint={hint}
          maxFileSize={maxFileSize}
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
  value,
  errorMessage,
  readOnly,
  setDeletedFiles,
  required,
  hint,
  label,
  maxFileSize,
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
    <>
      {label && (
        <InputLabel style={{ marginBottom: 8 }}>
          <Typography variant="body2" color="text.primary">
            {required && !disabled && (
              <Typography component="span" color="error" mr={0.5}>
                *
              </Typography>
            )}
            {label}
          </Typography>
        </InputLabel>
      )}
      <Grid
        container
        spacing={1}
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
        {(multiple ? !readOnly : !value) && (
          <Grid
            size={12}
            sx={{
              border: "2px dashed",
              borderColor: disabled ? "#9DA4AE" : "border.main",
              borderRadius: "4px",
              backgroundColor: disabled ? "transparent" : "#F3F4F6",
              position: "relative",
              "&:hover": disabled
                ? {}
                : {
                    backgroundColor: "#F6FEF9",
                    border: "2px dashed #067647",
                    "& p": {
                      color: "#067647",
                    },
                    "& span": {
                      color: "#067647",
                    },
                    "& #browse": {
                      color: "#1B8354",
                    },
                  },
            }}
          >
            <Box
              {...getRootProps()}
              sx={{
                p: 3,
                pointerEvents: disabled ? "none" : "auto",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                height: "100%",
                cursor: disabled ? "default" : "pointer",
              }}
            >
              <Box color={disabled ? "#9DA4AE" : "#161616"}>
                <SvgColor src="/assets/images/icons/file-upload.svg" />
              </Box>

              <Typography
                sx={{ mb: 1, mt: 3 }}
                color={disabled ? "#9DA4AE" : "#1F2A37"}
                fontWeight={500}
              >
                {required && !disabled && !readOnly && (
                  <Typography component="span" color="error" mr={0.5}>
                    *
                  </Typography>
                )}
                اسحب و أفلت الملفات هنا للرفع
              </Typography>

              <input {...getInputProps()} />

              {isDragActive ? (
                <Typography variant="body2">اسحب الملفات هنا</Typography>
              ) : (
                <Typography
                  variant="caption"
                  color={disabled ? "#9DA4AE" : "#384250"}
                >
                  {hint ?? getDefaultHint(maxFileSize)}
                </Typography>
              )}
              <Typography
                variant="body2"
                fontWeight={500}
                color={disabled ? "#9DA4AE" : "text.primary"}
                sx={{ px: 1.5, py: 0.75, mt: 3 }}
                id="browse"
              >
                تصفح الملفات
              </Typography>
            </Box>
          </Grid>
        )}
        {(multiple ? value?.length > 0 : value) &&
          (!multiple ? (
            <>
              {value && (
                <Grid size={12}>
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
                  <Grid key={index} size={12}>
                    <FileCard
                      file={file}
                      readOnly={disabled || readOnly}
                      onDelete={() => {
                        if (disabled || readOnly) {
                          return;
                        }
                        onChange(
                          value?.filter?.((f: any, i: number) =>
                            f?.id ? f?.id !== file?.id : i !== index,
                          ),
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
        {errorMessage && (
          <FormControl error>
            <FormHelperText>{errorMessage || "هذا الحقل مطلوب"}</FormHelperText>
          </FormControl>
        )}
      </Grid>
    </>
  );
};
