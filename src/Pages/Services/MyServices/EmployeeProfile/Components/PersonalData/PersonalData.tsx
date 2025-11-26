import Loader from "@/Components/Loader";
import { getProfileService } from "@/services/profile";
import { Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import PersonalDataForm from "./PersonalDataForm";

export default function PersonalData() {
  const { data, isPending, isError } = useQuery({
    queryKey: ["get-personal-data"],
    queryFn: async () => {
      const res = await getProfileService();
      return res?.data || {};
    },
  });

  if (isPending) return <Loader />;

  if (isError)
    return (
      <Typography sx={{ color: "error.main", textAlign: "center", py: 5 }}>
        حدث خطأ أثناء تحميل البيانات
      </Typography>
    );

  return <PersonalDataForm userData={data} />;
}
