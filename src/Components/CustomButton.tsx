// import { Button, styled } from "@mui/material";
// import type { ButtonProps } from "@mui/material";
// import type { ReactNode } from "react";

// // Define button variants
// type ButtonVariant = "default" | "primary" | "secondary" | "outlined" | "text";

// interface CustomButtonProps extends Omit<ButtonProps, "variant"> {
//   variant?: ButtonVariant;
//   children: ReactNode;
//   startIcon?: ReactNode;
//   endIcon?: ReactNode;
// }

// // Styled button component with variants
// const StyledButton = styled(Button)<{ customVariant: ButtonVariant }>(
//   ({ theme, customVariant }) => {
//     const baseStyles = {
//       borderRadius: "6px",
//       fontWeight: 500,
//       fontSize: "14px",
//       textTransform: "none" as const,
//       padding: "8px 16px",
//       minHeight: "40px",
//       transition: "all 0.2s ease-in-out",
//       fontFamily: "IBM Plex Sans Arabic",
//     };

//     switch (customVariant) {
//       case "default":
//         return {
//           ...baseStyles,
//           backgroundColor: "#ffffff",
//           color: "#384250",
//           border: "1px solid #D2D6DB",
//           "&:hover": {
//             backgroundColor: "#F9FAFB",
//             borderColor: "#9DA4AE",
//           },
//           "&:active": {
//             backgroundColor: "#F3F4F6",
//           },
//         };

//       case "primary":
//         return {
//           ...baseStyles,
//           backgroundColor: theme.palette.primary.main,
//           color: "#ffffff",
//           border: "1px solid transparent",
//           "&:hover": {
//             backgroundColor: "#166F47",
//           },
//           "&:active": {
//             backgroundColor: "#145A3A",
//           },
//         };

//       case "secondary":
//         return {
//           ...baseStyles,
//           backgroundColor: "#F9FAFB",
//           color: "#384250",
//           border: "1px solid #D2D6DB",
//           "&:hover": {
//             backgroundColor: "#F3F4F6",
//             borderColor: "#9DA4AE",
//           },
//           "&:active": {
//             backgroundColor: "#E5E7EB",
//           },
//         };

//       case "outlined":
//         return {
//           ...baseStyles,
//           backgroundColor: "transparent",
//           color: theme.palette.primary.main,
//           border: `1px solid ${theme.palette.primary.main}`,
//           "&:hover": {
//             backgroundColor: `${theme.palette.primary.main}10`,
//             borderColor: theme.palette.primary.main,
//           },
//           "&:active": {
//             backgroundColor: `${theme.palette.primary.main}20`,
//           },
//         };

//       case "text":
//         return {
//           ...baseStyles,
//           backgroundColor: "transparent",
//           color: "#384250",
//           border: "1px solid transparent",
//           "&:hover": {
//             backgroundColor: "#F9FAFB",
//           },
//           "&:active": {
//             backgroundColor: "#F3F4F6",
//           },
//         };

//       default:
//         return baseStyles;
//     }
//   }
// );

// export default function CustomButton({
//   variant = "primary",
//   children,
//   startIcon,
//   endIcon,
//   ...props
// }: CustomButtonProps) {
//   return (
//     <StyledButton
//       customVariant={variant}
//       startIcon={startIcon}
//       endIcon={endIcon}
//       {...props}
//     >
//       {children}
//     </StyledButton>
//   );
// }
