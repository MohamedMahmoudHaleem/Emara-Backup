import { Box, TableCell, TableRow, Typography } from "@mui/material";

export type TEmptyState = {
  icon?: string;
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
};

export function EmptyStateContent({ icon, title, subtitle, action }: TEmptyState) {
  return (
    <Box sx={{ display: "grid", placeItems: "center", textAlign: "center" }}>
      <Box
        sx={{
          width: "56px",
          height: "56px",
          display: "grid",
          placeItems: "center",
          backgroundColor: "#F9FAFB",
          borderRadius: "50%",
        }}
      >
        <img src={icon} alt="" />
      </Box>
      <Typography fontWeight={700} fontSize="20px" sx={{ mt: 1, mb: 1.5 }}>
        {title}
      </Typography>
      {subtitle && <Typography color="#1F2A37">{subtitle}</Typography>}
      {action && <Box sx={{ mt: 2.5 }}>{action}</Box>}
    </Box>
  );
}

// shown in place of the table when nothing has been added yet
export function TableNoData({
  icon = "/assets/images/icons/document.svg",
  title = "لا توجد بيانات حتى الآن",
  subtitle = "لم تتم إضافة أي بيانات بعد",
  action,
}: TEmptyState) {
  return (
    <Box
      sx={{ display: "grid", placeItems: "center", minHeight: "480px", mt: 2 }}
    >
      <EmptyStateContent
        icon={icon}
        title={title}
        subtitle={subtitle}
        action={action}
      />
    </Box>
  );
}

type Props = { columnsNumber: number };

// shown inside the table when a search or filter returns no results
export default function EmptyTable({ columnsNumber }: Props) {
  return (
    <TableRow>
      <TableCell colSpan={columnsNumber}>
        <Box sx={{ py: 15 }}>
          <EmptyStateContent
            icon="/assets/images/icons/table/search-failed.svg"
            title="لا توجد نتائج"
            subtitle="عذرًا!، لم يتم العثور على أي نتائج تطابق بحثك"
          />
        </Box>
      </TableCell>
    </TableRow>
  );
}
