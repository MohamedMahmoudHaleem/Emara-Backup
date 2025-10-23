import SearchServices from "@/app/[locale]/(dashboard)/ai-flow/[id]/_components/FlowPanel/components/Sidebar/SearchServices";
import { getServicesService } from "@/utils/services/aiFlow/services";
import {
  Backdrop,
  Box,
  CircularProgress,
  Typography,
  useTheme,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useCallback, useMemo, useState } from "react";

type Category = {
  id: string;
  name: string;
  icon?: string;
};

type Service = {
  id: string;
  name: string;
  icon?: string;
  children?: Service[];
};

export default function ChatServices() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const t = useTranslations("chat");

  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [selectedService, setSelectedService] = useState<string>();
  const [searchOpen, setSearchOpen] = useState<boolean>(false);

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  const {
    data: services,
    isLoading: isLoadingServices,
    isError,
    error,
  } = useQuery<any>({
    queryKey: ["services", selectedCategories],
    queryFn: () =>
      getServicesService({
        category_ids: selectedCategories?.map((category) => category?.id),
      }),
  });

  const filteredServices = useMemo(
    () =>
      services?.data?.filter((service: any) => service?.children?.length > 0),
    [services]
  );

  return (
    <Box
      sx={{
        borderRadius: ".75rem",
        border: { md: "1px solid" },
        borderColor: { md: "border.secondary" },
        p: 2,
        pt: 3,
        position: "relative",
      }}
      id="services"
    >
      <Typography
        variant="h4"
        color="primary.main"
        fontWeight={500}
        sx={{ mb: 2 }}
      >
        {t("select_service")}
      </Typography>
      <Box sx={{ display: "flex", width: 1 }}>
        <SearchServices
          selectedCategories={selectedCategories}
          setSelectedCategories={setSelectedCategories}
          openSearch={openSearch}
          closeSearch={closeSearch}
          searchOpen={searchOpen}
        />
      </Box>
      <Box>
        {searchOpen && (
          <Backdrop
            open={searchOpen}
            sx={{
              position: "absolute",
              borderRadius: "0px 0px 16px 16px",
              zIndex: 1200,
              backgroundColor: "#00000050",
            }}
          />
        )}

        {isLoadingServices ? (
          <Box sx={{ width: 1, display: "grid", placeItems: "center" }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            {filteredServices?.map((service: Service) => {
              const isSelected = selectedService === service.id;
              return (
                <Box key={service.id}>
                  {service?.children?.length &&
                    service?.children?.length > 0 && (
                      <Box
                        sx={{
                          px: 1,
                          py: 1,
                          m: 0,
                          backgroundColor: isSelected ? "#E8F4FF" : undefined,
                          mb: 2,
                          border: "1px solid",
                          borderColor: isSelected
                            ? "#B7DCFF"
                            : "border.secondary",
                          borderRadius: "8px",
                          cursor: "pointer",
                        }}
                        onClick={() => setSelectedService(service.id)}
                      >
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          {service.icon && (
                            <Box sx={{ mr: 1 }}>
                              <Image
                                src={service.icon}
                                style={{
                                  filter: isDark ? "invert(100%)" : "none",
                                }}
                                alt=""
                                width={24}
                                height={24}
                              />
                            </Box>
                          )}
                          <Typography fontWeight={500}>
                            {service.name}
                          </Typography>
                        </Box>
                      </Box>
                    )}
                </Box>
              );
            })}
          </>
        )}
      </Box>
    </Box>
  );
}
