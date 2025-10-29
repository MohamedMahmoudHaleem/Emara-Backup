import {
  Breadcrumbs,
  Link,
  styled,
  Typography,
  type SxProps,
} from "@mui/material";
import { Fragment } from "react/jsx-runtime";
import { SvgColor } from "./SvgColor/SvgColor";

type Props = { crumbs: { name: string; path?: string }[]; sx?: SxProps };

const Crumb = styled(Link)(({ theme }) => ({
  color: theme.palette.text.primary,
}));

export default function BreadCrumbs({ crumbs, sx }: Props) {
  return (
    <Breadcrumbs
      sx={sx}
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
      {crumbs.map((crumb) => (
        <Fragment key={crumb.name}>
          {crumb?.path ? (
            <Crumb underline="hover" color="inherit" href={crumb.path}>
              {crumb.name}
            </Crumb>
          ) : (
            <Typography>{crumb.name}</Typography>
          )}
        </Fragment>
      ))}
    </Breadcrumbs>
  );
}
