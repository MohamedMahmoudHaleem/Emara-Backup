import CustomInput from "@/Components/CustomInput";
import CustomModal from "@/Components/CustomModal";
import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { IFormInput } from "@/Components/DynamicForm/formInput.type";
import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import {
  getReportSharesService,
  revokeReportShareService,
  shareReportService,
} from "@/services/reportManagement/reports";
import {
  DEFAULT_ERROR_MESSAGE,
  getErrorMessage,
} from "@/utils/helpers/getErrorMessage";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  Stack,
  Typography,
} from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { IReport, IReportShare } from "../report.type";

const schema = yup.object({
  user_id: yup
    .number()
    .typeError("يجب اختيار الموظف")
    .required("يجب اختيار الموظف"),
  permission: yup.string().required("يجب اختيار الصلاحية"),
});

type ShareFormValues = yup.InferType<typeof schema>;

const isSuccess = (data: any) =>
  data?.success || [200, 201].includes(data?.code);

type Props = {
  open: boolean;
  onClose: () => void;
  report?: IReport | null;
};

export default function ShareReportModal({ open, onClose, report }: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const { enums } = useEnums();
  const reportId = report?.id as number;

  const methods = useForm({
    resolver: yupResolver(schema),
  });
  const { handleSubmit, reset, setError } = methods;

  useEffect(() => {
    if (open) reset({});
  }, [open, reset]);

  const { data, isLoading } = useQuery<{
    data: IReportShare[];
    report_url?: string;
  }>({
    queryKey: ["get-report-shares", reportId],
    // e.g. no permission on the report
    queryFn: () =>
      getReportSharesService({ id: reportId }).catch((err) => {
        toast.error({ msg: getErrorMessage(err) });
        onClose();
        throw err;
      }),
    enabled: open && !!report?.id,
    retry: false,
  });
  const shares = data?.data ?? [];

  const invalidateShares = () => {
    queryClient.invalidateQueries({
      queryKey: ["get-report-shares", reportId],
    });
    queryClient.invalidateQueries({ queryKey: ["get-reports"] });
  };

  const share = useMutation({
    mutationFn: (sendData: ShareFormValues) =>
      shareReportService({ id: reportId, sendData }),
    onSuccess: (data: any) => {
      if (isSuccess(data)) {
        invalidateShares();
        toast.success({
          title: "تمت المشاركة بنجاح!",
          msg: "تمت مشاركة التقرير",
        });
        onClose();
      } else {
        toast.error({ msg: data?.message || DEFAULT_ERROR_MESSAGE });
      }
    },
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({ msg: getErrorMessage(err) });
    },
  });

  const revoke = useMutation({
    mutationFn: (shareId: number) =>
      revokeReportShareService({ id: reportId, shareId }),
    onSuccess: (data: any) => {
      if (isSuccess(data)) {
        invalidateShares();
        toast.success({
          title: "تم الإلغاء!",
          msg: data?.message || "تم إلغاء المشاركة",
        });
      } else {
        toast.error({ msg: data?.message || DEFAULT_ERROR_MESSAGE });
      }
    },
    onError: (err) => {
      toast.error({ msg: getErrorMessage(err) });
    },
  });

  const copyLink = () => {
    if (!data?.report_url) return;
    navigator.clipboard.writeText(data.report_url);
    toast.success({ title: "تم النسخ!", msg: "تم نسخ رابط التقرير" });
  };

  const onSubmit = handleSubmit((data) => {
    share.mutate(data);
  });

  const inputs: IFormInput[] = [
    {
      type: "custom",
      name: "report_url",
      label: "رابط التقرير",
      component: (
        <CustomInput
          label="رابط التقرير"
          required
          fullWidth
          size="small"
          // read only, it's the report link from the shares response
          disabled
          value={data?.report_url ?? ""}
          placeholder="أدخل رابط التقرير"
          sx={{ "& input": { direction: "ltr", textAlign: "right" } }}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    title="نسخ الرابط"
                    disabled={!data?.report_url}
                    onClick={copyLink}
                  >
                    <SvgColor
                      width={18}
                      src="/assets/images/icons/link.svg"
                      color="#6C737F"
                    />
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
      ),
    },
    {
      type: "users",
      name: "user_id",
      label: "الموظف المشارك معه",
      placeholder: "حدّد الموظف المشارك معه التقرير",
      required: true,
    },
    {
      type: "select",
      name: "permission",
      label: "صلاحية الموظف",
      placeholder: "حدّد الصلاحية",
      options: enums?.reports?.share_permission ?? [],
      required: true,
    },
  ];

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="مشاركة التقرير"
      icon={
        <SvgColor
          width={20}
          src="/assets/images/icons/share.svg"
          color="#067647"
        />
      }
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <DynamicForm inputs={inputs} />

          {/* the current shares, to revoke them */}
          {(isLoading || !!shares.length) && (
            <Box sx={{ mt: 3 }}>
              <Typography variant="body2" color="text.primary" sx={{ mb: 1 }}>
                تمت المشاركة مع
              </Typography>

              {isLoading ? (
                <Box sx={{ display: "flex", justifyContent: "center", py: 1 }}>
                  <CircularProgress size={20} />
                </Box>
              ) : (
                <Stack
                  gap={1}
                  sx={{
                    maxHeight: 220,
                    overflowY: "auto",
                    border: "1px solid #E5E7EB",
                    borderRadius: "8px",
                    p: 1,
                  }}
                >
                  {shares.map((item) => (
                    <Stack
                      key={item.id}
                      direction="row"
                      alignItems="center"
                      gap={1.5}
                    >
                      <Avatar
                        src={item.user?.avatar?.url}
                        sx={{ width: 28, height: 28, fontSize: 13 }}
                      >
                        {item.user?.name?.charAt(0)?.toUpperCase()}
                      </Avatar>
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography variant="body2" fontWeight={500} noWrap>
                          {item.user?.name}
                        </Typography>
                      </Box>
                      <StatusChip
                        status="custom"
                        text={item.permission?.label}
                        color="#175CD3"
                        backgroundColor="#EFF8FF"
                      />
                      <IconButton
                        title="إلغاء المشاركة"
                        disabled={revoke.isPending}
                        onClick={() => revoke.mutate(item.id)}
                        sx={{ width: "32px", height: "32px" }}
                      >
                        {revoke.isPending && revoke.variables === item.id ? (
                          <CircularProgress size={16} />
                        ) : (
                          <SvgColor
                            width={18}
                            src="/assets/images/icons/delete.svg"
                            color="#B42318"
                          />
                        )}
                      </IconButton>
                    </Stack>
                  ))}
                </Stack>
              )}
            </Box>
          )}

          <Box style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
            <Button
              loading={share.isPending}
              type="submit"
              variant="contained"
              fullWidth
            >
              مشاركة التقرير
            </Button>
            <Button
              disabled={share.isPending}
              onClick={onClose}
              variant="outlined"
              fullWidth
            >
              إغلاق
            </Button>
          </Box>
        </form>
      </FormProvider>
    </CustomModal>
  );
}
