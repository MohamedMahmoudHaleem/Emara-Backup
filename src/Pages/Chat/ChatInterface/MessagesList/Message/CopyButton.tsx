import { IconButton } from "@mui/material";
import useToaster from "../../../../../utils/hooks/useSnackbar";

const CopyButton: React.FC<{ isUser: boolean; content: string }> = ({
  isUser,
  content,
}) => {
  const toast = useToaster();

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    toast.success({ msg: `${"message_copied"}` });
  };

  return (
    <IconButton
      size="small"
      onClick={handleCopy}
      sx={{
        position: "absolute",
        bottom: 0,
        right: isUser ? "unset" : 0,
        left: isUser ? 0 : "unset",
        transition: "opacity 0.3s",
        "&:hover": {
          scale: 1.1,
          backgroundColor: "#fff",
        },
        transform: `translate(${isUser ? "-" : ""}50%, 0%)`,
        opacity: 0,
        borderRadius: "1rem",
        backgroundColor: "#fff",
        p: 1,
      }}
    >
      C
    </IconButton>
  );
};

export default CopyButton;
