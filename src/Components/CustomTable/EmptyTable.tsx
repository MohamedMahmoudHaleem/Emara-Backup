import { Box, TableCell, TableRow, Typography } from "@mui/material";

type Props = { columnsNumber: number };

export default function EmptyTable({ columnsNumber }: Props) {
  return (
    <TableRow>
      <TableCell colSpan={columnsNumber}>
        <Box sx={{ display: "grid", placeItems: "center", py: 15 }}>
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
            <img src="/assets/images/icons/table/search-failed.svg" alt="sx" />
          </Box>
          <Typography fontWeight={700} fontSize="20px" sx={{ mt: 1, mb: 1.5 }}>
            لا توجد نتائج
          </Typography>
          <Typography color="#1F2A37">
            عذرًا!، لم يتم العثور على أي نتائج تطابق بحثك
          </Typography>
        </Box>
      </TableCell>
    </TableRow>
  );
}
