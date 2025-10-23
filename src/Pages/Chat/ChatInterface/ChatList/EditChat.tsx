import { IconButton } from "@mui/material";
import { type Dispatch, type SetStateAction } from "react";
import { useForm } from "react-hook-form";
import CustomInput from "../../../../Components/CustomInput";
// import * as yup from "yup";

type Props = {
  id: number;
  title: string;
  setIsEditing: Dispatch<SetStateAction<boolean>>;
};

export default function EditChat({ title }: Props) {
  // const schema = yup
  //   .object({
  //     title: yup.string().required(`${t("Please_Fill_Name_Field")}`),
  //   })
  //   .required();

  const {
    register,
    formState: { errors },
  } = useForm({
    // resolver: yupResolver(schema),
    defaultValues: { title },
  });

  return (
    <form
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <CustomInput
        fullWidth
        placeholder="Enter title"
        {...register("title")}
        helperText={errors?.title?.message}
        error={!!errors?.title?.message}
      />
      <IconButton
        disableRipple
        // loading={isPending}
        type="submit"
        sx={{
          color: "success.main",
          "&:hover": { scale: 1.1 },
          ml: 0.5,
          p: 0,
        }}
        onClick={(e) => {
          e?.stopPropagation();
        }}
      >
        x{/* <CheckCircleRoundedIcon sx={{ fontSize: "26px" }} /> */}
      </IconButton>
    </form>
  );
}
