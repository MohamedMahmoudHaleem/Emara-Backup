import { downloadFile } from "@/services/downloadFile";
import { downloadNodeService } from "@/services/folders";
import { getBlobErrorMessage } from "@/utils/helpers/getErrorMessage";
import useToaster from "@/utils/hooks/useSnackbar";
import { useMutation } from "@tanstack/react-query";
import { INode } from "../folder.type";

// the file name with its extension, unless the name already ends with it
const getDownloadName = ({ name, extension }: INode) =>
  extension && !name.toLowerCase().endsWith(`.${extension.toLowerCase()}`)
    ? `${name}.${extension}`
    : name;

export default function useDownloadNode(file?: INode) {
  const toast = useToaster();

  const { mutate, isPending } = useMutation({
    mutationFn: () =>
      downloadFile({
        service: () => downloadNodeService({ id: file?.id as number }),
        name: file ? getDownloadName(file) : "",
      }),
    onSuccess: () => {
      toast.success({
        title: "تحميل الملف",
        msg: "تم تحميل الملف بنجاح",
      });
    },
    onError: async (err) => {
      toast.error({ msg: await getBlobErrorMessage(err) });
    },
  });

  return { download: () => mutate(), isDownloading: isPending };
}
