import { useEffect, useRef, useCallback } from "react";
import _ from "lodash";
import { useStore } from "../store";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { useAuth } from "../utils/auth";

type Card = {
  id: number;
  image: string;
};

export function useMemoryGame(cards: Card[]) {
  const {
    gameState,
    setGameState,
    time,
    resetTime,
    incrementTime,
    pageNum,
    incrementPageNum,
    setScores,
    scores,
    matched,
    addMatched,
    resetMatched,
    flipped,
    addFlipped,
    resetFlipped,
    resetImages,
    winModalOpen,
    setWinModalOpen,
  } = useStore();
  const { user } = useAuth();
  const intervalRef = useRef(-1);
  const navigate = useNavigate();

  const { location } = useRouterState();

  useEffect(() => {
    if (gameState === "started") {
      intervalRef.current = window.setInterval(() => {
        incrementTime();
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
      intervalRef.current = -1;
    }

    return () => {
      clearInterval(intervalRef.current);
    };
  }, [gameState, incrementTime]);

  useEffect(() => {
    if (location.pathname === "/game" && gameState === "paused") {
      setGameState("started");
    } else if (location.pathname !== "/game" && gameState === "started") {
      setGameState("paused");
    }
    // Don't change state if game is won
    // 1.
  }, [location.pathname, gameState, setGameState]);

  const startNewGame = useCallback(
    _.throttle(async () => {
      incrementPageNum();
      resetTime();
      setWinModalOpen(false);
      resetMatched();
      resetFlipped();
      resetImages();
      setGameState("not_started");
    }, 1000),
    [pageNum, resetTime, incrementPageNum, resetMatched, resetImages]
  );

  const handleFlip = (id: number) => {
    if (flipped.length === 2 || gameState === "won") {
      return;
    }

    if (gameState === "not_started") {
      setGameState("started");
    }

    if (flipped.length < 2 && !flipped.includes(id)) {
      const newFlipped = [...flipped, id];
      addFlipped(id);

      if (newFlipped.length === 2) {
        const [first, second] = newFlipped;
        if (cards[first]?.image === cards[second]?.image) {
          const newMatched = [...matched, first, second];
          addMatched([first, second]);

          if (newMatched.length === cards.length) {
            setGameState("won");
            setScores([...scores, { name: user!, time }]);
            setWinModalOpen(true);
          }
        }

        setTimeout(() => {
          resetFlipped();
        }, 1000);
      }
    }
  };

  const handleShowScores = () => {
    navigate({ to: "/game/scores" });
    if (gameState !== "won") {
      setGameState("paused");
    }
  };

  return {
    time,
    flipped,
    matched,
    winModalOpen,
    handleFlip,
    startNewGame,
    handleShowScores,
    gameState,
    setGameState,
  };
}
