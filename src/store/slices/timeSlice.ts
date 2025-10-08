import type { StateCreator } from "zustand";

export interface TimeSlice {
  time: number;
  resetTime: () => void;
  incrementTime: () => void;
  setTime: (time: number) => void;
}

export const createTimeSlice: StateCreator<TimeSlice, [], [], TimeSlice> = (
  set
) => ({
  time: 0,
  resetTime: () => set({ time: 0 }),
  incrementTime: () => set((state) => ({ time: state.time + 1 })),
  setTime: (time) => set({ time }),
});
