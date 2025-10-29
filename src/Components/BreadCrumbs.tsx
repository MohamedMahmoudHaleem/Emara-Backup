import {
  Breadcrumbs,
  Link as MuiLink,
  styled,
  Typography,
  type SxProps,
} from "@mui/material";
import { Link } from "react-router-dom";
import { SvgColor } from "./SvgColor/SvgColor";

type Props = { crumbs: { name: string; path?: string }[]; sx?: SxProps };

const Crumb = styled(MuiLink)(({ theme }) => ({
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
      {crumbs.map((crumb) =>
        crumb?.path ? (
          <Crumb
            key={crumb.name}
            //@ts-expect-error valid prop
            component={Link}
            underline="hover"
            color="inherit"
            to={crumb.path}
          >
            {crumb.name}
          </Crumb>
        ) : (
          <Typography key={crumb.name}>{crumb.name}</Typography>
        )
      )}
    </Breadcrumbs>
  );
}
