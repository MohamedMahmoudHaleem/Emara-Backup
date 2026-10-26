import { SvgColor } from "@/Components/SvgColor";
import { Box, Button } from "@mui/material";

type Props = {
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  questionsData: any;
};

const PaginationButton = ({
  currentPage,
  setCurrentPage,
  questionsData,
}: Props) => {
  const isLastPage =
    questionsData?.meta?.current_page === questionsData?.meta?.last_page;
  const isFirstPage = currentPage === 1;

  const handleNext = () => {
    if (!isLastPage) setCurrentPage((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (!isFirstPage) setCurrentPage((prev) => prev - 1);
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "right",
        alignItems: "center",
        gap: 2,
      }}
    >
      {!isFirstPage && (
        <Button
          onClick={handlePrev}
          disabled={isFirstPage}
          variant="contained"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            transition: "all 0.3s ease",
          }}
        >
          <SvgColor
            width={18}
            src="/assets/images/icons/nextArrow.svg"
            color="white"
            style={{
              transform: "rotate(180deg)",
            }}
          />
          السابق
        </Button>
      )}

      {!isLastPage && (
        <Button
          onClick={handleNext}
          disabled={isLastPage}
          variant="contained"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            transition: "all 0.3s ease",
          }}
        >
          التالي
          <SvgColor
            width={18}
            src="/assets/images/icons/nextArrow.svg"
            color="white"
          />
        </Button>
      )}
    </Box>
  );
};

export default PaginationButton;
