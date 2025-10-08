import {
  Modal,
  Paper,
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  useTheme,
  useMediaQuery,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

import { useAuth } from "@/utils";
import { useStore } from "@/store";

export const Route = createFileRoute("/game/scores")({
  component: RouteComponent,
});

function RouteComponent() {
  const theme = useTheme();
  const navigate = useNavigate();
  const { scores, time: currentTime } = useStore();
  const { user } = useAuth();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const sortedScores = scores.sort((a, b) => a.time - b.time);

  const handleClose = () => {
    navigate({ to: "/game" });
  };

  return (
    <Modal
      open
      onClose={handleClose}
      slotProps={{
        backdrop: {
          sx: {
            backdropFilter: "blur(5px)",
          },
        },
      }}
    >
      <Box
        component={Paper}
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: isMobile ? 300 : 360,
          bgcolor: (theme) => theme.palette.background.default,
          borderRadius: 2,
          boxShadow: 24,
          p: 2,
          color: theme.palette.text.primary,
        }}
      >
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mb: 2,
          }}
        >
          <Typography variant="h6">Fastest Memorizers</Typography>
        </Box>

        <Box sx={{ minHeight: 450, maxHeight: 450, overflowY: "scroll" }}>
          <List disablePadding>
            {sortedScores.length > 0 ? (
              sortedScores?.map(({ name, time }, idx) => (
                <Box key={`${idx}-${name}`}>
                  <ListItem
                    sx={{
                      background:
                        name === user && time === currentTime
                          ? theme.palette.primary.main
                          : name === user
                            ? "#ffffff10"
                            : "",
                      borderRadius: 2,
                      mb: 1,
                    }}
                  >
                    <ListItemText primary={`${idx + 1}. ${name}`} />
                    <Typography
                      variant="body2"
                      color={theme.palette.text.primary}
                    >
                      {time}s
                    </Typography>
                  </ListItem>
                </Box>
              ))
            ) : (
              <Typography
                variant="body1"
                color={theme.palette.text.primary}
                textAlign="center"
              >
                No scores yet! Play a game to set a new record!
              </Typography>
            )}
          </List>
        </Box>
      </Box>
    </Modal>
  );
}
