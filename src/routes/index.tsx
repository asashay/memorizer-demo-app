// src/pages/StartPage.tsx
import { useState } from "react";
import { useForm } from "react-hook-form";
import _ from "lodash";
import { Box, Button, Typography, useTheme } from "@mui/material";
import type { Theme } from "@mui/material";
import { useNavigate, createFileRoute, redirect } from "@tanstack/react-router";

import { useAuth, createGradient, createReverseGradient } from "@/utils";
import { useStore } from "@/store";
import { NameInput } from "@/components";

export const Route = createFileRoute("/")({
  component: LoginPage,
  beforeLoad: ({ context }) => {
    if (context.auth.isAuthenticated) {
      return redirect({ to: "/game" });
    }
  },
});

function LoginPage() {
  const { login } = useAuth();
  const { resetTime, setImages, setGameState, resetMatched, resetFlipped } =
    useStore();
  const navigate = useNavigate({ from: "/" });
  const theme = useTheme();
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, touchedFields },
  } = useForm<{ name: string }>({
    mode: "onTouched",
    defaultValues: { name: "" },
  });
  const name = watch("name");

  const onSubmit = async (data: { name: string }) => {
    setLoading(true);
    await login(data.name);
    resetTime();
    setImages([]);
    setGameState("not_started");
    resetMatched();
    resetFlipped();
    navigate({ to: "/game" });
    setLoading(false);
  };

  const handleStart = _.throttle(handleSubmit(onSubmit), 500, {
    leading: true,
    trailing: false,
  });

  return (
    <Box
      sx={{
        position: "relative",
        zIndex: 1,
        width: "100%",
        maxWidth: 420,
        textAlign: "center",
        p: { xs: 3, sm: 4, md: 6 },
        bgcolor: theme.palette.background.paper,
        borderRadius: 2,
        boxShadow: "0 8px 32px rgba(0,0,0,0.7)",
        backdropFilter: "blur(4px)",
      }}
    >
      <Typography
        variant="h5"
        sx={{
          mb: 2,
          color: theme.palette.text.secondary,
          fontSize: { xs: "1.2rem", sm: "1.5rem" },
        }}
      >
        Enter your name
      </Typography>

      <form onSubmit={handleStart}>
        <NameInput
          {...{ register, errors, touchedFields, name, handleStart, theme }}
        />
      </form>

      <StartGameButton
        {...{ handleStart: () => handleStart(), name, loading, theme }}
      />

      <AnimatedIcon {...{ theme }} />
    </Box>
  );
}

interface StartGameButtonProps {
  handleStart: () => void;
  name: string;
  loading: boolean;
  theme: Theme;
}

const StartGameButton = ({
  handleStart,
  name,
  loading,
  theme,
}: StartGameButtonProps) => (
  <Button
    fullWidth
    onClick={handleStart}
    disabled={!name.trim() || loading}
    sx={{
      mb: 4,
      py: 1.5,
      textTransform: "none",
      fontWeight: 700,
      background: createGradient(
        theme.palette.primary.main,
        theme.palette.secondary.main
      ),
      boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
      "&:hover": {
        boxShadow: "0 6px 20px rgba(0,0,0,0.4)",
        background: createReverseGradient(
          theme.palette.primary.main,
          theme.palette.secondary.main
        ),
      },
      cursor: "pointer",
      color: theme.palette.text.primary,
    }}
  >
    {loading ? "Logging you in..." : "Start the Game ☕"}
  </Button>
);

interface AnimatedIconProps {
  theme: Theme;
}

const AnimatedIcon = ({ theme }: AnimatedIconProps) => {
  const iconSize = { xs: 32, sm: 40 };
  const triangleWidth = iconSize.xs / 2;
  const triangleHeight = (iconSize.xs * 35) / 40;
  const circleSize = (iconSize.xs * 14) / 40;

  const smTriangleWidth = iconSize.sm / 2;
  const smTriangleHeight = (iconSize.sm * 35) / 40;
  const smCircleSize = (iconSize.sm * 14) / 40;

  return (
    <Box
      sx={{
        width: { xs: 80, sm: 96 },
        height: { xs: 80, sm: 96 },
        mx: "auto",
        borderRadius: "50%",
        border: "2px solid",
        borderImageSlice: 1,
        borderImageSource: createGradient(
          theme.palette.secondary.main,
          theme.palette.primary.main
        ),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        animation: "rotate 12s linear infinite",
        "@keyframes rotate": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      }}
    >
      <Box
        sx={{
          position: "relative",
          width: { xs: iconSize.xs, sm: iconSize.sm },
          height: { xs: iconSize.xs, sm: iconSize.sm },
        }}
      >
        <Box
          component="span"
          sx={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: 0,
            height: 0,
            borderLeft: {
              xs: `${triangleWidth}px solid transparent`,
              sm: `${smTriangleWidth}px solid transparent`,
            },
            borderRight: {
              xs: `${triangleWidth}px solid transparent`,
              sm: `${smTriangleWidth}px solid transparent`,
            },
            borderBottom: {
              xs: `${triangleHeight}px solid ${theme.palette.secondary.light}`,
              sm: `${smTriangleHeight}px solid ${theme.palette.secondary.light}`,
            },
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: 0,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: 1,
          }}
        >
          <Box
            sx={{
              width: { xs: circleSize, sm: smCircleSize },
              height: { xs: circleSize, sm: smCircleSize },
              borderRadius: "50%",
              bgcolor: theme.palette.secondary.light,
            }}
          />
          <Box
            sx={{
              width: { xs: circleSize, sm: smCircleSize },
              height: { xs: circleSize, sm: smCircleSize },
              borderRadius: "50%",
              bgcolor: theme.palette.primary.main,
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};
