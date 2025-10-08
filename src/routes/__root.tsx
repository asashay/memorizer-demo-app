import { useEffect } from "react";
import {
  Outlet,
  createRootRouteWithContext,
  useLocation,
  useNavigate,
} from "@tanstack/react-router";
import { Box, Typography, useTheme } from "@mui/material";
import { type QueryClient } from "@tanstack/react-query";

import { type AuthContext, useAuth, createTextGradient } from "@/utils";

interface MyRouterContext {
  auth: AuthContext;
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  component: Root,
});

export default function Root() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const theme = useTheme();
  useEffect(() => {
    if (!isAuthenticated && location.pathname !== "/") {
      navigate({ to: "/" });
    }
  }, [isAuthenticated, location.pathname]);
  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100vh",
        bgcolor: theme.palette.background.default,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
      }}
    >
      {/* Background “glow” circles */}
      <Box
        sx={{
          position: "absolute",
          top: "-10%",
          left: "10%",
          width: 300,
          height: 300,
          bgcolor: `${theme.palette.secondary.main}99`, // Add transparency
          borderRadius: "50%",
          filter: "blur(120px)",
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "-10%",
          right: "10%",
          width: 300,
          height: 300,
          bgcolor: `${theme.palette.secondary.main}99`, // Add transparency
          borderRadius: "50%",
          filter: "blur(120px)",
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          top: "5%",
          zIndex: 1,
        }}
      >
        <Typography
          variant="h2"
          sx={{
            mb: { xs: 2, sm: 3 },
            fontWeight: 700,
            lineHeight: 1,
            fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4.5rem" },
            background: createTextGradient(
              theme.palette.secondary.main,
              theme.palette.primary.main
            ),
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          MEMORIZER
        </Typography>
      </Box>
      <Outlet />
    </Box>
  );
}
