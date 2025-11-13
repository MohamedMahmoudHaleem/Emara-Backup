import SettingsButton from "@Components/SettingsButton";
import StatusChip from "@Components/StatusChip";
import { SvgColor } from "@Components/SvgColor";
import {
  Badge,
  Box,
  Button,
  Grid,
  InputAdornment,
  Popover,
  Skeleton,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";

export interface Avatar {
  id: number;
  file_name: string;
  name: string;
  extension: string;
  mime_type: string;
  url: string;
}

export interface Recipient {
  id: number;
  name: string;
  avatar: Avatar;
}

export interface OptionValue {
  value: string;
  label: string;
}

export interface GreetingCardActions {
  is_deletable: boolean;
}

export interface GreetingCard {
  id: number;
  title: string;
  type: OptionValue;
  template: OptionValue;
  message: string;
  is_public: boolean;
  is_mailable: boolean;
  status: OptionValue;
  to: Recipient[];
  from: Recipient | null;
  actions: GreetingCardActions;
}

interface CardsProps {
  data: GreetingCard[] | undefined;
  isLoading: boolean;
}

export default function Cards({ data, isLoading }: CardsProps) { 

  const [filterAnchorEl, setFilterAnchorEl] = useState<null | HTMLElement>(
    null
  );

  const handleFilterClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const handleFilterClose = () => {
    setFilterAnchorEl(null);
  };

  const filterOpen = Boolean(filterAnchorEl);

  return (
    <>
      <Box>
        <Box
          sx={{
            display: "flex",
            gap: 2,
            alignItems: "center",
            justifyContent: "space-between",
            p: "0.5rem",
            width: "100%",
            mt: "3rem",
          }}
        >
          <Typography fontSize={18} fontWeight={700}>
            البطاقات
          </Typography>

          <Box display="flex" gap={2}>
            <TextField
              size="small"
              placeholder="بحث ..."
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <img src="/assets/images/icons/search.svg" alt="search" />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{ width: 1, maxWidth: 320 }}
            />

            <Box sx={{ display: "flex", gap: "10px" }}>
              <Badge color="error" variant="dot">
                <Button
                  sx={{
                    borderColor: "border.secondary",
                    width: 40,
                    height: 40,
                    minWidth: "unset",
                  }}
                  variant="outlined"
                  onClick={handleFilterClick}
                >
                  <img
                    src="/assets/images/icons/table/filter.svg"
                    alt="filter"
                  />
                </Button>
              </Badge>

              <Popover
                open={filterOpen}
                anchorEl={filterAnchorEl}
                onClose={handleFilterClose}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "left",
                }}
                slotProps={{
                  paper: {
                    elevation: 1,
                    sx: { borderRadius: "0.75rem", p: 2, minWidth: 220 },
                  },
                }}
              >
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={1}
                >
                  <Typography fontWeight={600}>الفلاتر</Typography>
                  <Button size="small" onClick={handleFilterClose}>
                    إعادة تعيين
                  </Button>
                </Box>

                <Typography variant="body2" color="text.secondary">
                  لا توجد فلاتر حالياً.
                </Typography>
              </Popover>
            </Box>
          </Box>
        </Box>
        {/* --------------------- */}
        <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
          {isLoading ? <Skeleton variant="rectangular" width={100} height={100} /> : data?.map((item) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.id}>
              <Box
                sx={{
                  bgcolor: "#F9FAFB",
                  p: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.2rem",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: 4,
                      backgroundColor: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxSizing: "content-box",
                    }}
                  >
                    <SvgColor
                      color="#067647"
                      width={22}
                      src="/assets/images/icons/moon.svg"
                    />
                  </Box>
                  <SettingsButton menuItems={[{ label: "Edit" }]} />
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: ".5rem",
                  }}
                >
                  <Typography
                    sx={{
                      color: "#1F2A37",
                      fontSize: "18px",
                      fontWeight: "700",
                    }}
                  >
                    {item.title}
                  </Typography>
                  <Typography
                    sx={{
                      color: "#1F2A37",
                      fontSize: "16px",
                      fontWeight: "400",
                    }}
                  >
                    {item.message}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", gap: ".5rem" }}>
                  <StatusChip status="normal" text={item.type.label} />
                  <StatusChip status="normal" text={item.status.label} />
                </Box>

                <Box sx={{ display: "flex", gap: ".3rem" }}>
                  <Typography
                    sx={{
                      fontSize: "12px",
                      color: "#1F2A37",
                      fontWeight: "400",
                      display: "flex",
                      alignItems: "center",
                      gap: ".2rem",
                      mt: ".4rem",
                      border: "solid 1px #E5E7EB",
                      borderRadius: "4px",
                      p: "2px 4px",
                    }}
                  >
                    <SvgColor
                      color="#000"
                      width={12}
                      src="/assets/images/icons/calendar.svg"
                    />
                    {item.template.label}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "12px",
                      color: "#1F2A37",
                      fontWeight: "400",
                      display: "flex",
                      alignItems: "center",
                      gap: ".2rem",
                      mt: ".4rem",
                      border: "solid 1px #E5E7EB",
                      borderRadius: "4px",
                      p: "2px 4px",
                    }}
                  >
                    <SvgColor
                      color="#000"
                      width={12}
                      src="/assets/images/icons/user.svg"
                    />
                    إلى: {item?.to?.length > 0 ? item?.to?.map((recipient) => recipient.name).join(", ") : "عامه"}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
}
