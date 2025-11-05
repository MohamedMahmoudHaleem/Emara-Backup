import {
  Box,
  Button,
  FormControl,
  FormHelperText,
  type SxProps,
  Typography,
} from "@mui/material";
import { formatFileSize } from "@utils/helpers/formatFileSize";
import { useEffect } from "react";
import { type Accept, useDropzone } from "react-dropzone";
import { type Control, Controller } from "react-hook-form";
import { SvgColor } from "../SvgColor";

type FileInputProps = {
  control: Control<any>;
  accept?: Accept;
  type?: string;
  multiple?: boolean;
  required?: boolean;
  disabled?: boolean;
  id: string;
  label?: string;
  resetField?: (name: string) => void;
  errorMessage?: string;
  showImage?: boolean;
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
  showImage?: boolean;
  readOnly?: boolean;
}

export default function FileInput({
  sx,
  control,
  accept,
  type,
  multiple = false,
  required = false,
  disabled = false,
  id,
  label,
  resetField,
  errorMessage,
  showImage,
}: FileInputProps & { sx?: SxProps }) {
  useEffect(() => {
    if (resetField && disabled) {
      resetField(id);
    }
  }, [resetField, disabled, id]);

  return (
    <Controller
      name={id}
      control={control}
      defaultValue={multiple ? [] : null}
      rules={{
        ...(required ? { required: "هذا الحقل مطلوب" } : { required: false }),
      }}
      render={({ field: { onChange, value, disabled: readOnly } }) => {
        console.log({ readOnly });

        return (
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
            showImage={showImage}
            readOnly={readOnly}
          />
        );
      }}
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
  showImage,
  readOnly,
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

  console.log({ value });

  return (
    <Box
      sx={{
        my: 2,
        border: `${readOnly ? "1px dashed" : ""}`,
        borderColor: "border.main",
        borderRadius: "4px",
        ...sx,
      }}
    >
      {(multiple ? value?.length > 0 : value) ? (
        !multiple ? (
          <Box
            sx={{
              p: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Box sx={{ ml: 2 }}>
                <Typography
                  sx={{
                    WebkitLineClamp: 1,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "-webkit-box",
                    WebkitBoxOrient: "vertical",
                    wordBreak: "break-word",
                    whiteSpace: "pre-line",
                    width: 1,
                    flexGrow: 1,
                  }}
                >
                  {value?.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {formatFileSize(value?.size)}
                </Typography>
              </Box>

              {showImage && (
                <>
                  {typeof value === "string" && type === "Image" && (
                    <Box
                      position="relative"
                      sx={{ width: "30px", height: "30px", ml: 2 }}
                    >
                      <img
                        src={value}
                        alt=""
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                          objectPosition: "center",
                        }}
                      />
                    </Box>
                  )}

                  {typeof value === "string" && type === "Video" && (
                    <Box
                      sx={{
                        width: "15rem",
                        aspectRatio: "16 / 7",
                        ml: 2,
                        borderRadius: "8px",
                        overflow: "hidden",
                        boxShadow: 1,
                      }}
                    >
                      <video
                        controls
                        src={value}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          borderRadius: "8px",
                          display: "block",
                        }}
                      />
                    </Box>
                  )}
                </>
              )}
            </Box>
            <Button
              color="error"
              size="small"
              sx={{
                p: 0,
                minWidth: "unset",
                borderRadius: "50%",
                backgroundColor: "#FEF3F2",
                width: "36px",
                height: "36px",
              }}
              onClick={() => onChange(null)}
            >
              <img
                src={"/assets/images/icons/delete.svg"}
                width={18}
                height={18}
                alt=""
              />
            </Button>
          </Box>
        ) : (
          value.length > 0 && (
            <>
              {value.map((file: File, index: number) =>
                readOnly ? (
                  <Box
                    key={index}
                    sx={{
                      backgroundColor: "#F9FAFB",
                      borderRadius: "4px",
                      m: 2,
                      p: 2,
                      width: "274px",
                    }}
                  >
                    <img
                      width={242}
                      src="/assets/images/icons/doc-preview.svg"
                    />
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mt: 2,
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 1,
                        }}
                      >
                        <SvgColor
                          src="/assets/images/icons/file.svg"
                          color="black"
                        />
                        <Typography variant="button" sx={{}}>
                          {file.name}
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          gap: 1,
                        }}
                      >
                        <SvgColor
                          src="/assets/images/icons/eye.svg"
                          color="black"
                        />
                        <SvgColor
                          src="/assets/images/icons/download.svg"
                          color="black"
                        />
                        {!readOnly && (
                          <SvgColor
                            src="/assets/images/icons/delete.svg"
                            color="red"
                          />
                        )}
                      </Box>
                    </Box>
                  </Box>
                ) : (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 3,
                    }}
                  >
                    <Box
                      key={index}
                      sx={{
                        backgroundColor: "#F9FAFB",
                        borderRadius: "4px",
                        m: 2,
                        p: 2,
                        width: "274px",
                      }}
                    >
                      <img
                        width={242}
                        src="/assets/images/icons/doc-preview.svg"
                      />
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          mt: 2,
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 1,
                          }}
                        >
                          <SvgColor
                            src="/assets/images/icons/file.svg"
                            color="black"
                          />
                          <Typography variant="button" sx={{}}>
                            {file.name}
                          </Typography>
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            gap: 1,
                          }}
                        >
                          <SvgColor
                            src="/assets/images/icons/eye.svg"
                            color="black"
                          />
                          <SvgColor
                            src="/assets/images/icons/download.svg"
                            color="black"
                          />
                          {!readOnly && (
                            <SvgColor
                              src="/assets/images/icons/delete.svg"
                              color="red"
                            />
                          )}
                        </Box>
                      </Box>
                    </Box>
                    <Box
                      {...getRootProps()}
                      sx={{
                        p: "16px",
                        my: 2,
                        px: 0.5,
                        py: 5,
                        borderRadius: "4px",
                        border: "1px dashed #E5E7EB",
                        backgroundColor: disabled
                          ? "background.secondary"
                          : "inherit",
                        pointerEvents: disabled ? "none" : "auto",
                        zIndex: 1500,
                      }}
                    >
                      <Typography sx={{ mb: 1 }}>
                        رفع المرفقات {label || type}
                      </Typography>

                      <input {...getInputProps()} />

                      {disabled ? (
                        <Typography variant="body2">
                          لا يمكنك رفع الملفات
                        </Typography>
                      ) : isDragActive ? (
                        <Typography variant="body2">
                          اسحب الملفات هنا
                        </Typography>
                      ) : (
                        <Box textAlign="start">
                          <Typography variant="body2">
                            الحد الأقصى لحجم الملف المسموح به هو 2 ميجابايت،
                            وتشمل الصيغ المدعومة .jpg و .png و .pdf.
                          </Typography>
                        </Box>
                      )}

                      <Button
                        sx={{
                          color: "#fff",
                          backgroundColor: "#0D121C",
                          mt: 2,
                        }}
                      >
                        تصفح الملفات
                      </Button>
                    </Box>
                  </Box>
                )
              )}
            </>
          )
        )
      ) : (
        <Box
          {...getRootProps()}
          sx={{
            p: "16px",
            px: 1,
            py: 2,
            backgroundColor: disabled ? "background.secondary" : "inherit",
            pointerEvents: disabled ? "none" : "auto",
            zIndex: 1500,
          }}
        >
          <Typography sx={{ mb: 1 }}>رفع المرفقات {label || type}</Typography>

          <input {...getInputProps()} />

          {disabled ? (
            <Typography variant="body2">لا يمكنك رفع الملفات</Typography>
          ) : isDragActive ? (
            <Typography variant="body2">اسحب الملفات هنا</Typography>
          ) : (
            <Box textAlign="start">
              <Typography variant="body2">
                الحد الأقصى لحجم الملف المسموح به هو 2 ميجابايت، وتشمل الصيغ
                المدعومة .jpg و .png و .pdf.
              </Typography>
            </Box>
          )}

          <Button sx={{ color: "#fff", backgroundColor: "#0D121C", mt: 2 }}>
            تصفح الملفات
          </Button>
        </Box>
      )}
      {errorMessage && (
        <FormControl error>
          <FormHelperText>{errorMessage || "هذا الحقل مطلوب"}</FormHelperText>
        </FormControl>
      )}
    </Box>
  );
};
