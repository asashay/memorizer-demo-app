import type { StateCreator } from "zustand";

export interface ImagesSlice {
  totalImages: number;
  setTotalImages: (totalImages: number) => void;
  pageNum: number;
  incrementPageNum: () => void;
  setPageNum: (pageNum: number) => void;
  images: { id: number; image: string }[];
  setImages: (images: { id: number; image: string }[]) => void;
  resetImages: () => void;
}

export const createImagesSlice: StateCreator<
  ImagesSlice,
  [],
  [],
  ImagesSlice
> = (set) => ({
  totalImages: 0,
  setTotalImages: (totalImages: number) => set({ totalImages }),
  pageNum: 1,
  incrementPageNum: () =>
    set((state) => ({
      pageNum: state.pageNum >= 100 ? 1 : state.pageNum + 1,
    })),
  setPageNum: (pageNum: number) => set({ pageNum }),
  images: [],
  setImages: (images) => set({ images }),
  resetImages: () => set({ images: [] }),
});
