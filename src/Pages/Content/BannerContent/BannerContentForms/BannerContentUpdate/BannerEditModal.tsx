import CustomModal from "@/Components/CustomModal";
import Loader from "@/Components/Loader";
import { SvgColor } from "@/Components/SvgColor";
import { useQuery } from "@tanstack/react-query";
import { showBannerService } from "@/services/content/banners";
import { IBanner } from "../../bannerContent.type";
import BannerUpdateForm from "./BannerUpdateForm";

type Props = {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  banner?: IBanner;
  isView?: boolean;
  onEdit?: () => void;
};

export default function BannerEditModal({
  open,
  onClose,
  banner,
  onSuccess,
  isView,
  onEdit,
}: Props) {
  const { data, isLoading } = useQuery({
    queryFn: () => banner?.id && showBannerService({ id: banner?.id }),
    queryKey: ["show-banner", banner?.id],
    enabled: !!banner?.id,
  });

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={`${isView ? "عرض" : "تعديل"} البانر`}
      icon={
        <SvgColor
          width={20}
          src="/assets/images/icons/card.svg"
          color="#175CD3"
        />
      }
    >
      {isLoading ? (
        <Loader />
      ) : (
        <BannerUpdateForm
          banner={data}
          onClose={onClose}
          onSuccess={onSuccess}
          isView={isView}
          onEdit={onEdit}
        />
      )}
    </CustomModal>
  );
}
