import { Box, Grid } from "@mui/material";
import useToaster from "../utils/hooks/useSnackbar";

export default function IconsPage() {
  const toaster = useToaster();
  // Get all SVG files from a directory
  const svgModules = import.meta.glob("/public/assets/images/**/*.svg", {
    eager: true,
    as: "url",
  });
  console.log("🚀 ~ IconsPage ~ svgModules:", svgModules);
  // Map over them
  const svgFiles = Object.entries(svgModules).map(([path, url]) => ({
    name: path.split("/").pop()?.replace(".svg", ""),
    url: url as string,
    path,
  }));

  return (
    <Box py={2} pb={16}>
      <Grid container flexWrap={"wrap"} gap={2}>
        {svgFiles.map((svg) => (
          <Grid
            size={1}
            sx={{
              backgroundColor: "#f3f3f2",
              borderRadius: "16px",
              position: "relative",
              overflow: "hidden",
              "&:hover": {
                "& > #copy-box": {
                  display: "grid",
                },
              },
            }}
          >
            <Box
              id="copy-box"
              onClick={() => {
                navigator.clipboard.writeText(svg.path);
                toaster.success({
                  msg: "icon path copied",
                  title: "Copy Icon",
                });
              }}
              sx={{
                display: "none",
                position: "absolute",
                inset: 0,
                placeItems: "center",
                backgroundColor: "#00000022",
                cursor: "pointer",
                color: "#fff",
              }}
            >
              Copy
            </Box>
            <div
              style={{
                display: "grid",
                placeItems: "center",
                paddingTop: "5px",
                height: "100%",
              }}
            >
              <img width={30} key={svg.name} src={svg.path} alt={svg.name} />
              <p>{svg.name}</p>
            </div>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
