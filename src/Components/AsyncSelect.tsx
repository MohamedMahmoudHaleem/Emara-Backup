import {
  Box,
  CircularProgress,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  SelectProps,
  Typography,
} from "@mui/material";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useRef } from "react";
type Option = {
  id: string | number;
  label: string;
};

type FetchResponse = {
  data: Option[];
  meta: { current_page: number | null };
};

type PaginatedSelectProps = {
  label?: string;
  value: string | number | "";
  fetchItems: ({ page }: { page?: number }) => Promise<FetchResponse>;
  queryKey?: string;
  isDisabled?: boolean;
  renderLabel?: (option: any) => string;
  renderValue?: (option: any) => string | number;
  error?: boolean;
  helperText?: string;
  required?: boolean;
} & Omit<SelectProps, "value" | "onChange">;

export function AsyncSelect({
  label,
  value,
  fetchItems,
  queryKey = "paginated-select",
  isDisabled = false,
  disabled = false,
  error,
  renderLabel,
  renderValue,
  helperText,
  required,
  ...props
}: PaginatedSelectProps) {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
    isError,
    isFetching,
  } = useInfiniteQuery<FetchResponse, Error>({
    queryKey: [queryKey, props?.name],
    queryFn: ({ pageParam = 1 }) => fetchItems({ page: Number(pageParam) }),
    getNextPageParam: (lastPage) => (lastPage?.meta?.current_page || 0) + 1,
    retry: 1,
    initialPageParam: 1,
  });
  const observerRef = useRef<HTMLDivElement | null>(null);

  const items = useMemo(
    () => data?.pages.flatMap((page) => page.data) ?? [],
    [data]
  );

  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [entry] = entries;
      if (entry.isIntersecting && hasNextPage) {
        fetchNextPage();
      }
    },
    [fetchNextPage, hasNextPage]
  );

  useEffect(() => {
    if (!hasNextPage) return;
    const observer = new IntersectionObserver(handleObserver, { threshold: 1 });
    const current = observerRef.current;
    if (current) observer.observe(current);
    return () => {
      if (current) observer.unobserve(current);
    };
  }, [handleObserver, hasNextPage]);

  const renderLoading = (
    <MenuItem disabled>
      <Box display="flex" alignItems="center" gap={1}>
        <CircularProgress size={18} />
      </Box>
    </MenuItem>
  );

  const renderError = (
    <MenuItem disabled>
      <Typography color="error" variant="body2">
        هناك خطأ في تحميل البيانات
      </Typography>
    </MenuItem>
  );

  return (
    <>
      {label && (
        <InputLabel style={{ marginBottom: 8 }}>
          <Typography variant="body2" color="text.primary">
            {required && !disabled && (
              <Typography component="span" color="error" mr={0.5}>
                *
              </Typography>
            )}
            {label}
          </Typography>
        </InputLabel>
      )}
      <FormControl error={error} sx={{ width: 1 }} disabled={isDisabled}>
        <Select
          value={value || ""}
          MenuProps={{
            PaperProps: {
              style: { maxHeight: 300, overflow: "auto" },
            },
          }}
          IconComponent={(props) => (
            <Box
              {...props}
              sx={{
                top: "calc(50% - 11.5px) !important",
              }}
            >
              <img src="/assets/images/icons/arrow-down.svg" alt="" />
            </Box>
          )}
          readOnly={disabled}
          {...props}
        >
          {isFetching && renderLoading}

          {isError && renderError}

          {status === "success" &&
            items.map((item) => (
              <MenuItem
                key={renderValue ? renderValue(item) : item?.id}
                value={renderValue ? renderValue(item) : item?.id}
              >
                {renderLabel ? renderLabel(item) : item?.label}
              </MenuItem>
            ))}

          {hasNextPage && isFetchingNextPage && (
            <MenuItem disabled>
              <Box
                ref={observerRef}
                display="flex"
                justifyContent="center"
                alignItems="center"
                py={1}
              >
                <CircularProgress size={18} />
              </Box>
            </MenuItem>
          )}

          {status === "success" && items.length === 0 && (
            <MenuItem disabled>
              <Typography variant="body2" color="text.secondary">
                لا يوجد
              </Typography>
            </MenuItem>
          )}
        </Select>
        {error && (
          <FormHelperText>{helperText || "هذا الحقل مطلوب"}</FormHelperText>
        )}
      </FormControl>
    </>
  );
}
