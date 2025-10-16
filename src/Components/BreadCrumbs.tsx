import { Breadcrumbs, Link, styled, Typography } from "@mui/material";
import { SvgColor } from "./SvgColor/SvgColor";

type Props = { crumbs: { name: string; path?: string }[] };

const Crumb = styled(Link)(({ theme }) => ({
  color: theme.palette.text.primary,
}));

export default function BreadCrumbs({ crumbs }: Props) {
  return (
    <Breadcrumbs
      separator={
        <div style={{ transform: "rotate(90deg)" }}>
          <SvgColor
            src="/assets/images/icons/chevron-down.svg"
            width="16px"
            height="16px"
            color="#9DA4AE"
          />
        </div>
      }
      aria-label="breadcrumb"
    >
      {crumbs.map((crumb) =>
        crumb?.path ? (
          <Crumb underline="hover" color="inherit" href={crumb.path}>
            {crumb.name}
          </Crumb>
        ) : (
          <Typography>{crumb.name}</Typography>
        )
      )}
    </Breadcrumbs>
  );
}
