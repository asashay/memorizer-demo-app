import { create } from "zustand";
import { persist } from "zustand/middleware";
import { createGameSlice, type GameSlice, type GameState } from "./slices/gameSlice";
import { createImagesSlice, type ImagesSlice } from "./slices/imagesSlice";
import { createTimeSlice, type TimeSlice } from "./slices/timeSlice";

export type { GameState };

export const useStore = create<GameSlice & TimeSlice & ImagesSlice>()(
  persist(
    (...a) => ({
      ...createGameSlice(...a),
      ...createTimeSlice(...a),
      ...createImagesSlice(...a),
    }),
    {
      name: "store",
    }
  )
);
