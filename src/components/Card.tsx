import { Box, useTheme, useMediaQuery } from "@mui/material";
import { keyframes } from "@emotion/react";
import { type PairedImage } from "@/utils/types";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
const flipAnim = keyframes`
  from { transform: rotateY(90deg); opacity: 0; }
  to   { transform: rotateY(0deg); opacity: 1; }
`;

interface CardProps {
  card: PairedImage;
  isFlipped: boolean;
  onClick: (id: number) => void;
}

export function Card({ card, isFlipped, onClick }: CardProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Box
      tabIndex={0}
      key={card.id}
      onClick={() => onClick(card.id)}
      sx={{
        width: isMobile ? 80 : 120,
        height: isMobile ? 80 : 120,
        perspective: 600,
        cursor: "pointer",
        "& .inner": {
          width: "100%",
          height: "100%",
          borderRadius: 2,
          position: "relative",
          transformStyle: "preserve-3d",
          transition: "transform 0.6s",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          boxShadow: isFlipped
            ? "0 0 12px 2px rgba(250, 149, 236, 0.8)"
            : "4px 4px 12px rgba(0,0,0,0.6), -4px -4px 12px rgba(255,255,255,0.05)",
          animation: `${flipAnim} 0.4s`,
        },
        "& .face": {
          position: "absolute",
          width: "100%",
          height: "100%",
          backfaceVisibility: "hidden",
          borderRadius: 2,
        },
        "& .front": {
          background: `radial-gradient(circle, #1f2937 0%, #111827 100%)`,
          borderRadius: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: theme.palette.text.primary,
        },
        "& .back": {
          bgcolor: theme.palette.primary.main,
          transform: "rotateY(180deg)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: theme.palette.text.primary,
        },
      }}
    >
      <Box className="inner">
        <Box className="face front">
          <AutoAwesomeIcon
            sx={{
              fontSize: isMobile ? 20 : 40,
              opacity: 0.5,
              "&:hover": {
                opacity: 1,
              },
            }}
          />
        </Box>
        <Box className="face back">
          <img
            src={card.image}
            alt={card.image}
            style={{ width: "100%", height: "100%" }}
          />
        </Box>
      </Box>
    </Box>
  );
}
