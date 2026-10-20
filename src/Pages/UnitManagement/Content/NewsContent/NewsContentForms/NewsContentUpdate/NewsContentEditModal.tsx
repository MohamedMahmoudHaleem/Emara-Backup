import CustomModal from "@/Components/CustomModal";
import Loader from "@/Components/Loader";
import { SvgColor } from "@/Components/SvgColor";
import { useQuery } from "@tanstack/react-query";
import NewsContentUpdateForm from "./NewsContentUpdateForm";
import { INewsContent } from "../../newsContent.type";
import { showNewsContentService } from "@/services/content/news";

type Props = {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  newsContent?: INewsContent;
  isView?: boolean;
  onEdit?: () => void;
};

export default function NewsContentEditModal({
  open,
  onClose,
  newsContent,
  onSuccess,
  isView,
  onEdit,
}: Props) {
  const { data, isLoading } = useQuery({
    queryFn: () =>
      newsContent?.id && showNewsContentService({ id: newsContent?.id }),
    queryKey: ["show-news-content", newsContent?.id],
    enabled: !!newsContent?.id,
  });

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={`${isView ? "عرض" : "تعديل"} الخبر`}
      icon={
        <SvgColor
          width={20}
          src="/assets/images/icons/news.svg"
          color="#067647"
        />
      }
    >
      {isLoading ? (
        <Loader />
      ) : (
        <NewsContentUpdateForm
          newsContent={data}
          onClose={onClose}
          onSuccess={onSuccess}
          isView={isView}
          onEdit={onEdit}
        />
      )}
    </CustomModal>
  );
}
