import CustomCard from "@/Components/CustomCard";
import { SvgColor } from "@/Components/SvgColor";
import { downloadAttachmentService } from "@/services/attachment";
import { downloadFile } from "@/services/downloadFile";
import useToaster from "@/utils/hooks/useSnackbar";
import {
  Box,
  Button,
  CardActionArea,
  Grid,
  styled,
  Typography,
} from "@mui/material";
import { useMutation } from "@tanstack/react-query";

interface IRegulationItem {
  label: string;
  value: number;
}

const StyleIcon = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: theme.palette.bg.secondary,
  borderRadius: 50,
  padding: "16px",
  gap: "6px",
  width: 32,
  height: 32,
}));

export default function LatestRegulations({
  regulations,
  isLoading,
}: {
  regulations?: IRegulationItem[];
  isLoading?: boolean;
}) {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "right",
          gap: "8px",
          mb: 3,
          mt: 8,
        }}
      >
        <StyleIcon>
          <SvgColor
            src="/assets/images/icons/document.svg"
            width={11.667}
            height={14.334}
            color="#067647"
          />
        </StyleIcon>
        <Box
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="h6" fontWeight={700}>
            السياسات و القرارات المُضافة حديثًا
          </Typography>
        </Box>
      </Box>
      <Grid container spacing={3} sx={{ mt: 4, flexGrow: 1 }}>
        {regulations?.map((item) => (
          <Grid size={{ xs: 12, md: 6, lg: 3 }} key={item?.value}>
            <Regulation isLoading={isLoading} item={item} />
          </Grid>
        ))}
      </Grid>
    </>
  );
}

const Regulation = ({
  isLoading,
  item,
}: {
  isLoading?: boolean;
  item: IRegulationItem;
}) => {
  const toast = useToaster();

  const { mutate, isPending } = useMutation({
    mutationFn: async () =>
      await downloadFile({
        service: () => downloadAttachmentService({ id: item?.value }),
        name: item?.label,
      }),
    onSuccess: () => {
      toast.success({
        title: "تحميل الملف",
        msg: "تم تحميل الملف بنجاح",
      });
    },
    onError: (error) => {
      console.error(error);
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  return (
    <CardActionArea
      sx={{ p: 0, borderRadius: "16px", height: 1 }}
      onClick={() => mutate()}
    >
      <CustomCard
        icon={"/assets/images/icons/document.svg"}
        isLoading={isLoading || isPending}
        style={{ height: "100%" }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: 1,
            width: 1,
          }}
        >
          <Typography variant="h6">{item?.label}</Typography>

          <Box sx={{ alignSelf: "end" }}>
            <Button sx={{ width: "40px", height: "40px", minWidth: "40px" }}>
              <SvgColor
                src="/assets/images/icons/open.svg"
                width={12}
                color="#161616"
              />
            </Button>
          </Box>
        </Box>
      </CustomCard>
    </CardActionArea>
  );
};
