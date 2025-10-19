import { useSnackbar, type OptionsObject } from "notistack";

interface ToastOptions extends OptionsObject {
  title?: string;
}

interface ToasterProps {
  msg: string;
  title?: string;
}

type SnackVariants =
  | "success"
  | "default"
  | "error"
  | "warning"
  | "info"
  | undefined;

let toaster: {
  success: (props: ToasterProps) => void;
  default: (props: ToasterProps) => void;
  error: (props: ToasterProps) => void;
  warn: (props: ToasterProps) => void;
  info: (props: ToasterProps) => void;
};

const useToaster = () => {
  const { enqueueSnackbar } = useSnackbar();

  class Toaster {
    public default({ msg, title }: ToasterProps) {
      this.toast({ msg, title, variant: "default" });
    }

    public success({ msg, title }: ToasterProps) {
      this.toast({ msg, title, variant: "success" });
    }

    public error({ msg, title }: ToasterProps) {
      this.toast({ msg, title, variant: "error" });
    }

    public warn({ msg, title }: ToasterProps) {
      this.toast({ msg, title, variant: "warning" });
    }

    public info({ msg, title }: ToasterProps) {
      this.toast({ msg, title, variant: "info" });
    }

    private toast({
      msg,
      variant,
      title,
    }: {
      msg: string;
      variant: SnackVariants;
      title?: string;
    }) {
      enqueueSnackbar(msg, { variant, title } as ToastOptions);
    }
  }

  if (!toaster) toaster = new Toaster();

  return toaster;
};

export default useToaster;
