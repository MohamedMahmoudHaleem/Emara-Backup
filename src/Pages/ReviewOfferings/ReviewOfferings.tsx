import Loader from "@/Components/Loader";
import { SvgColor } from "@/Components/SvgColor";
import { getReviewOfferingsService } from "@/services/offerings/reviewerOfferings";
import { Box, Card, CardActionArea, Grid, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import SectionTitle from "../../Components/SectionTitle";

export default function ReviewOfferings() {
  const { data, isLoading } = useQuery({
    queryFn: getReviewOfferingsService,
    queryKey: ["get-review-offerings"],
  });

  return (
    <Box>
      <SectionTitle title="إدارة ومتابعة الطلبات" />
      <Grid container spacing={3}>
        {isLoading ? (
          <Loader />
        ) : (
          data?.map(
            (offering: {
              id: number;
              processing_tickets_count: number;
              title: string;
            }) => (
              <Grid key={0} size={{ xs: 12, md: 4 }}>
                <Card
                  elevation={0}
                  sx={{ backgroundColor: "#FFFFFF", borderRadius: "16px" }}
                >
                  <CardActionArea
                    component={Link}
                    to={`/review-offerings/${offering.id}`}
                    sx={{ p: 2 }}
                  >
                    <Box
                      sx={{
                        borderRadius: "50%",
                        backgroundColor: "#F3FCF6",
                        width: "48px",
                        height: "48px",
                        display: "grid",
                        placeItems: "center",
                      }}
                    >
                      <SvgColor
                        src={"/assets/images/icons/files/total.svg"}
                        color={"#067647"}
                        width={24}
                      />
                    </Box>
                    <Typography
                      mt={3}
                      variant="h6"
                      fontWeight={700}
                      color="#1F2A37"
                    >
                      {offering.title}
                    </Typography>

                    <Box
                      sx={{
                        border: `1px solid`,
                        px: 1,
                        py: 0.5,
                        width: "fit-content",
                        borderRadius: 0.5,
                        my: 1,
                        ...(offering?.processing_tickets_count > 0
                          ? {
                              bgColor: "#FFF8E1",
                              color: "#93370D",
                              borderColor: "#FEDF89",
                            }
                          : {
                              bgColor: "#ECFDF3",
                              color: "#085D3A",
                              borderColor: "#ABEFC6",
                            }),
                      }}
                    >
                      <Typography>
                        {offering?.processing_tickets_count > 0
                          ? offering?.processing_tickets_count +
                            " طلبات بإنتظار المراجعة"
                          : "مكتمل"}
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                        width: 1,
                      }}
                    >
                      <Box sx={{ px: 2, py: 1 }}>
                        <img src="/assets/images/icons/arrow-nav.svg" alt="" />
                      </Box>
                    </Box>
                  </CardActionArea>
                </Card>
              </Grid>
            ),
          )
        )}
      </Grid>
    </Box>
  );
}
