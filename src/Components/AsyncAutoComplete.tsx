import {
  Autocomplete,
  Avatar,
  Chip,
  CircularProgress,
  FormControl,
  InputLabel,
  TextField,
  Typography,
} from "@mui/material";
import { useInfiniteQuery } from "@tanstack/react-query";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export type Option = {
  id: string | number;
  label: string;
  [key: string]: any;
};

export type FetchResponse = {
  data: Option[];
  meta: { current_page: number | null; next_page: number | null };
};

/** Sentinel id for the special "select all" option. Never emitted through `onChange`. */
const ALL_OPTION_ID = "__all__";

export type AsyncAutocompleteProps<Multiple extends boolean | undefined = false> = {
  label?: string;
  name?: string;
  /** The form field value (id or array of ids) */
  value?: Multiple extends true ? (string | number)[] : string | number | "";
  fetchItems: ({
    page,
    search,
    filters,
  }: {
    page?: number;
    search?: string;
    filters?: Record<string, any>;
  }) => Promise<FetchResponse>;
  isDisabled?: boolean;
  error?: boolean;
  helperText?: string;
  multiple?: Multiple;
  enableSearch?: boolean;
  placeholder?: string;
  onChange?: (
    value: Multiple extends true ? (string | number)[] : string | number | "",
  ) => void;
  getOptionLabel?: (option: Option) => string;
  isOptionEqualToValue?: (option: Option, value: Option) => boolean;
  required?: boolean;
  /** Enables the special "select all" option. Only applies when `multiple` is true. Defaults to false. */
  allowAll?: boolean;
  /** Label for the special "select all" option. Only shown when `allowAll` and `multiple` are true. */
  allOptionLabel?: string;
  filters?: Record<string, any>;
} & Omit<
  React.ComponentProps<typeof Autocomplete<Option, Multiple, false, false>>,
  "renderInput" | "options" | "onChange" | "multiple" | "value"
>;

export function AsyncAutoComplete<Multiple extends boolean | undefined = false>({
  label,
  placeholder,
  name,
  value,
  fetchItems,
  isDisabled = false,
  error,
  helperText,
  multiple = false as Multiple,
  enableSearch = true,
  getOptionLabel = (opt) => opt.label,
  isOptionEqualToValue = (o, v) => o.id === v.id,
  onChange,
  getOptionKey,
  required,
  disabled,
  allowAll = false,
  allOptionLabel = "الكل",
  filters,
  ...props
}: AsyncAutocompleteProps<Multiple>) {
  const [search, setSearch] = useState("");
  const observerRef = useRef<HTMLDivElement | null>(null);

  const queryKey = useMemo(
    () => [
      "async-autocomplete",
      name,
      enableSearch ? search : undefined,
      filters,
    ],
    [name, enableSearch, search, filters],
  );

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
    isError,
    isFetching,
  } = useInfiniteQuery<FetchResponse, Error>({
    queryKey,
    queryFn: ({ pageParam = 1 }) =>
      fetchItems({
        page: Number(pageParam),
        search: enableSearch ? search : "",
        filters,
      }),
    getNextPageParam: (lastPage) => lastPage?.meta?.next_page ?? null,
    retry: 1,
    initialPageParam: 1,
  });

  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [entry] = entries;
      if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
    [fetchNextPage, hasNextPage, isFetchingNextPage],
  );

  useEffect(() => {
    const observer = new IntersectionObserver(handleObserver, { threshold: 1 });
    const current = observerRef.current;
    if (current) observer.observe(current);
    return () => {
      if (current) observer.unobserve(current);
    };
  }, [handleObserver]);

  const options = useMemo(
    () => data?.pages.flatMap((page) => page.data) ?? [],
    [data],
  );

  // The "select all" pseudo-option (enabled via `allowAll`). It only lives
  // inside this component and is never pushed to the outer state (onChange only
  // ever emits real option ids).
  const allOption = useMemo<Option>(
    () => ({ id: ALL_OPTION_ID, label: allOptionLabel }),
    [allOptionLabel],
  );

  const allSelected = useMemo(() => {
    if (!allowAll || !multiple || options.length === 0 || !Array.isArray(value))
      return false;
    return options.every((opt) => value.includes(opt.id));
  }, [allowAll, multiple, options, value]);

  // Options rendered in the listbox, with the "All" entry prepended.
  const displayOptions = useMemo(
    () =>
      allowAll && multiple && options.length > 0
        ? [allOption, ...options]
        : options,
    [allowAll, multiple, options, allOption],
  );

  const selectedOption = useMemo(() => {
    if (multiple) {
      if (!Array.isArray(value)) return allSelected ? [allOption] : [];
      const selected = options.filter((opt) => value.includes(opt.id));
      return allSelected ? [allOption, ...selected] : selected;
    }
    return options.find((opt) => opt.id === value) || null;
  }, [options, value, multiple, allSelected, allOption]);

  return (
    <>
      {label && (
        <InputLabel sx={{ mb: 1 }}>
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

      <FormControl fullWidth error={error} disabled={isDisabled}>
        <Autocomplete
          disableCloseOnSelect
          limitTags={2}
          multiple={multiple}
          disablePortal
          filterOptions={(x) => x}
          options={displayOptions}
          loading={isFetching}
          value={selectedOption as any}
          getOptionLabel={getOptionLabel}
          getOptionKey={getOptionKey}
          isOptionEqualToValue={isOptionEqualToValue}
          onChange={(_, newValue) => {
            if (multiple) {
              const newOptions = newValue as Option[];
              const hasAll = newOptions.some((opt) => opt.id === ALL_OPTION_ID);

              // "All" was just clicked -> select every loaded option.
              if (hasAll && !allSelected) {
                const existingIds = Array.isArray(value) ? value : [];
                onChange?.(
                  Array.from(
                    new Set([...existingIds, ...options.map((opt) => opt.id)]),
                  ) as any,
                );
                return;
              }

              // "All" was unchecked -> clear the selection.
              if (!hasAll && allSelected) {
                onChange?.([] as any);
                return;
              }

              // Normal selection: strip the sentinel so it never reaches the
              // outer state.
              const ids = newOptions
                .filter((opt) => opt.id !== ALL_OPTION_ID)
                .map((opt) => opt.id);
              onChange?.(ids as any);
            } else {
              const id = (newValue as Option | null)?.id ?? "";
              onChange?.(id as any);
            }
          }}
          onInputChange={(_, newValue, reason) => {
            if (!enableSearch) return;
            if (reason === "input") setSearch(newValue.trim());
          }}
          readOnly={!enableSearch || disabled}
          renderValue={(values, getItemProps) =>
            (Array.isArray(values) ? values : [values]).map(
              (option: any, index: number) => {
                //@ts-expect-error there is key
                const { key, ...itemProps } = getItemProps({ index });

                const label = getOptionLabel
                  ? getOptionLabel(option)
                  : option?.label;
                return (
                  <Chip
                    key={key}
                    variant="outlined"
                    icon={
                      <Avatar
                        src={option?.avatar?.url || ""}
                        alt={label}
                        style={{
                          width: 18,
                          height: 18,
                          border: "2px solid #FFFFFF",
                          marginRight: 4,
                          marginLeft: 0,
                        }}
                      >
                        {label?.charAt(0)?.toUpperCase()}
                      </Avatar>
                    }
                    deleteIcon={
                      multiple ? (
                        <img
                          style={{ paddingLeft: 8, width: 20 }}
                          src="/assets/images/icons/close.svg"
                        />
                      ) : (
                        <></>
                      )
                    }
                    label={label}
                    sx={{
                      borderRadius: "4px",
                      border: "1px solid #E5E7EB",
                      height: "24px",
                      backgroundColor: "#F9FAFB",
                    }}
                    size="small"
                    {...itemProps}
                  />
                );
              },
            )
          }
          renderInput={(params) => (
            <TextField
              {...params}
              placeholder={placeholder}
              error={error}
              helperText={helperText}
              slotProps={{
                input: {
                  ...params.InputProps,
                  endAdornment: (
                    <>
                      {isFetching ? (
                        <CircularProgress color="inherit" size={20} />
                      ) : null}
                      {params.InputProps.endAdornment}
                    </>
                  ),
                },
              }}
            />
          )}
          slotProps={{
            listbox: {
              style: {
                maxHeight: 300,
                overflow: "auto",
              },
              ref: (ref: any) => {
                if (ref) observerRef.current = ref;
              },
            },
          }}
          noOptionsText={
            isError
              ? "حدث خطأ أثناء تحميل البيانات"
              : status === "success" && options.length === 0
                ? "لا توجد نتائج"
                : "جار التحميل..."
          }
          {...props}
        />
      </FormControl>
    </>
  );
}
