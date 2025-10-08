import type { StateCreator } from "zustand";

export type GameState = "not_started" | "started" | "paused" | "won";

export interface GameSlice {
  gameState: GameState;
  setGameState: (gameState: GameState) => void;
  scores: { name: string; time: number }[];
  setScores: (scores: { name: string; time: number }[]) => void;
  matched: number[];
  addMatched: (newMatched: number[]) => void;
  resetMatched: () => void;
  flipped: number[];
  addFlipped: (id: number) => void;
  resetFlipped: () => void;
  winModalOpen: boolean;
  setWinModalOpen: (isOpen: boolean) => void;
}

export const createGameSlice: StateCreator<GameSlice, [], [], GameSlice> = (
  set
) => ({
  gameState: "not_started",
  setGameState: (gameState: GameState) => set({ gameState }),
  scores: [],
  setScores: (scores: { name: string; time: number }[]) => set({ scores }),
  matched: [],
  addMatched: (newMatched) =>
    set((state) => ({ matched: [...state.matched, ...newMatched] })),
  resetMatched: () => set({ matched: [] }),
  flipped: [],
  addFlipped: (id) => set((state) => ({ flipped: [...state.flipped, id] })),
  resetFlipped: () => set({ flipped: [] }),
  winModalOpen: false,
  setWinModalOpen: (isOpen) => set({ winModalOpen: isOpen }),
});
