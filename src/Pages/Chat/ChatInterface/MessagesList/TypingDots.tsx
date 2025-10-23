import { Box } from "@mui/material";
import { keyframes, styled } from "@mui/system";

type DotProps = {
  delay: string;
};

const typingAnimation = keyframes`
  0% {
    transform: translateY(0) scaleY(1);
  }
  100% {
    transform: translateY(-120%) scaleY(0.75);
  }
`;

const Dot = styled(Box, {
  shouldForwardProp: (prop) => prop !== "delay",
})<DotProps>(({ delay }) => ({
  width: 4,
  height: 4,
  borderRadius: "1rem",
  backgroundColor: "currentColor",
  animation: `${typingAnimation} 0.5s infinite alternate backwards cubic-bezier(.9,0,.95,.84)`,
  animationDelay: delay,
}));

const TypingDots: React.FC = () => {
  return (
    <Box display="flex" alignItems="center" gap={0.5} sx={{ p: 1 }}>
      <Dot delay="0s" sx={{ opacity: 0.4 }} />
      <Dot delay="0.2s" sx={{ opacity: 0.6 }} />
      <Dot delay="0.4s" sx={{ opacity: 0.8 }} />
    </Box>
  );
};

export default TypingDots;
