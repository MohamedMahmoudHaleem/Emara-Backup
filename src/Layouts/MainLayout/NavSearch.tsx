import useDebounce from "@/utils/hooks/useDebounce";
import { Autocomplete, TextField, Typography } from "@mui/material";
import { useCallback, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { navActions, navData, NavItem } from "./navData";
import { useAbilities } from "@/Contexts/AbilitiesContext";

const normalizeArabic = (text: string = "") =>
  text
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ئ/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/\s+/g, " ")
    .trim();

export default function NavSearch() {
  const navigate = useNavigate();
  const { abilities } = useAbilities();

  const inputRef = useRef<HTMLInputElement>(null);

  const [searchValue, setSearchValue] = useState("");

  const debounce = useDebounce(searchValue, 200);

  const getNavItems = useCallback(
    (navData: NavItem[], navParent?: NavItem): NavItem[] => {
      return navData?.flatMap((nav) => {
        if (navParent)
          nav = {
            ...nav,
            type: navParent?.label,
            path: `${navParent?.path}${nav?.path}`,
          };

        return nav?.children ? getNavItems(nav.children, nav) : nav;
      });
    },
    [],
  );

  const filterOptions = (options: any) =>
    options?.filter((option: any) => {
      const label = normalizeArabic(option.label ?? "");
      const type = normalizeArabic(option.type ?? "");

      return label.includes(debounce) || type.includes(debounce);
    });

  return (
    <Autocomplete
      freeSolo
      limitTags={1}
      sx={{ width: { xs: "100%", sm: "200px", md: "334px" } }}
      options={[
        ...(getNavItems(navData(abilities))?.filter(
          (item) => item?.canView !== false,
        ) ?? []),
        ...(navActions?.filter((option) => option?.path) ?? []),
      ]}
      value={undefined}
      onChange={(_, option: any) => {
        if (option?.path) navigate(option?.path);
      }}
      filterOptions={filterOptions}
      getOptionLabel={(option: any) => option?.name || ""}
      groupBy={(option) => option?.type}
      onInputChange={(e: any) => setSearchValue(e?.target?.value)}
      inputValue={searchValue ?? ""}
      renderInput={(params: any) => (
        <TextField
          {...params}
          placeholder="بحث"
          variant="outlined"
          InputProps={{
            ...params.InputProps,
            startAdornment: (
              <img src="/assets/images/icons/search.svg" alt="" />
            ),
          }}
          inputRef={inputRef}
        />
      )}
      renderOption={(props, option, { selected }) => {
        const { key, ...optionProps } = props;

        return (
          <li key={option?.path ?? key} {...optionProps}>
            <Typography
              component={Link}
              to={option?.path ?? ""}
              sx={{
                ...optionProps.style,
                display: "flex",
                justifyContent: "space-between",
                borderRadius: "6px",
                backgroundColor: selected ? "background.secondary" : undefined,
                marginBottom: "1px",
                textDecoration: "none",
                color: "text.primary",
              }}
            >
              {option?.label}
            </Typography>
          </li>
        );
      }}
      noOptionsText={"لا يوجد نتائج"}
    />
  );
}
