import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import {
  Box,
  IconButton,
  Typography,
  useTheme,
  CircularProgress,
  useMediaQuery,
} from "@mui/material";
import { Dialog, DialogContent, Button } from "@mui/material";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PersonIcon from "@mui/icons-material/Person";
import { RestartAlt, Leaderboard, Logout } from "@mui/icons-material";
import { keyframes } from "@emotion/react";

import { Card } from "@/components";
import { useStore } from "@/store";
import { useAuth, fetchImages, createBackgroundGradient } from "@/utils";
import { useMemoryGame } from "@/hooks/useMemoryGame";

export const Route = createFileRoute("/game")({
  component: MemoryGame,
  beforeLoad: ({ context }) => {
    if (!context.auth.isAuthenticated) {
      throw redirect({ to: "/" });
    }
  },
});

const gradientBackground = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

export default function MemoryGame() {
  const { pageNum, images, setImages, setPageNum } = useStore();
  const { user, logout } = useAuth();
  const theme = useTheme();

  const {
    isLoading,
    data: fetchedImagesData,
    error,
  } = useQuery({
    queryKey: ["images", pageNum],
    queryFn: () => {
      return fetchImages(pageNum);
    },
    enabled: images.length === 0,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (fetchedImagesData?.images) {
      setImages(fetchedImagesData.images);
      setPageNum(fetchedImagesData.pageNum + 1);
    }
  }, [fetchedImagesData, setImages, setPageNum]);

  const cards = images;

  const {
    time,
    flipped,
    matched,
    winModalOpen,
    handleFlip,
    startNewGame,
    handleShowScores,
  } = useMemoryGame(cards);

  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
        background: createBackgroundGradient(),
        backgroundSize: "400% 400%",
        animation: `${gradientBackground} 15s ease infinite`,
        padding: 4,
        width: isMobile ? "100%" : "600px",
        height: isMobile ? "100%" : "550px",
        borderRadius: 2,
      }}
    >
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: theme.palette.text.primary,
          flexWrap: "wrap",
        }}
      >
        <Box
          display="flex"
          gap={2}
          mb={2}
          justifyContent={"space-between"}
          flexGrow={isMobile ? 1 : 0}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <PersonIcon />
            <Typography
              sx={{
                textWrap: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                maxWidth: "120px",
              }}
            >
              {user}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <AccessTimeIcon />
            <Typography>{time}s</Typography>
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: isMobile ? 0.5 : 2,
            justifyContent: "space-between",
            flexGrow: isMobile ? 1 : 0,
          }}
        >
          <IconButton
            sx={{
              color: theme.palette.tertiary.main,
              gap: 1,
            }}
            onClick={startNewGame}
          >
            <RestartAlt />
            New Game
          </IconButton>
          <IconButton
            sx={{
              color: theme.palette.tertiary.main,
              gap: 1,
            }}
            onClick={handleShowScores}
          >
            <Leaderboard />
            Score Board
          </IconButton>
          <IconButton
            sx={{
              color: theme.palette.tertiary.main,
              gap: 1,
            }}
            onClick={async () => {
              await logout();
            }}
          >
            <Logout />
            Logout
          </IconButton>
        </Box>
      </Box>

      {/* Card Grid */}
      {isLoading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "40vh",
          }}
        >
          <CircularProgress />
        </Box>
      ) : error ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "40vh",
          }}
        >
          <Typography variant="h6">
            Error fetching images, try starting new game!
          </Typography>
        </Box>
      ) : (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: isMobile ? "repeat(3, 1fr)" : "repeat(4, 1fr)",
            gap: 2,
          }}
        >
          {cards.map((card) => (
            <Card
              key={card.id}
              card={card}
              isFlipped={flipped.includes(card.id) || matched.includes(card.id)}
              onClick={handleFlip}
            />
          ))}
        </Box>
      )}
      <Dialog
        open={winModalOpen}
        onClose={() => {}}
        slotProps={{
          paper: {
            sx: {
              p: 4,
              borderRadius: 4,
              textAlign: "center",
              backgroundColor: `${theme.palette.background.default}`,
              width: "480px",
              height: "320px",
            },
          },
        }}
      >
        <DialogContent
          sx={{
            pt: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <EmojiEventsIcon
            sx={{
              fontSize: isMobile ? 40 : 64,
              color: theme.palette.warning.main,
            }}
          />
          <Typography
            variant={isMobile ? "h6" : "h4"}
            sx={{ mt: 2, color: theme.palette.text.primary }}
          >
            You won in {time}s
          </Typography>
          <Box
            mt={3}
            sx={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              alignItems: "center",
              justifyContent: "center",
              gap: isMobile ? 1 : 0,
            }}
          >
            <Button variant="contained" onClick={startNewGame}>
              Play Again
            </Button>
            <Button
              variant="outlined"
              onClick={handleShowScores}
              sx={{ ml: 2 }}
            >
              Score Board
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
      <Outlet />
    </Box>
  );
}
