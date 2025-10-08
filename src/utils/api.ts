import { z } from "zod";
import type { APIResponse, PairedImage } from "./types";

const responseSchema = z.object({
  data: z.array(
    z.object({
      id: z.number().optional(),
      image_id: z.string(),
      title: z.string().optional(),
    })
  ),
});

const processAndPairImages = (artworks: APIResponse): PairedImage[] => {
  const fetchedImages = artworks.data.map(
    (artwork) =>
      `https://www.artic.edu/iiif/2/${artwork.image_id}/full/843,/0/default.jpg`
  );

  const pairedImages = [...fetchedImages, ...fetchedImages];
  const shuffledImages = pairedImages.sort(() => Math.random() - 0.5);

  return shuffledImages.map((image, i) => ({
    id: i,
    image: image,
  }));
};

const MAX_RETRIES = 5;
// there is a 60 requests / minute limit per IP
const RETRY_DELAY = 1050;

const fetchArtworksWithRetry = async (
  pageNum: number
): Promise<{ images: PairedImage[]; pageNum: number }> => {
  let lastError: Error | null = null;

  // sometimes API returns non valid image_ids, we need to refetch images then
  for (let i = 0; i < MAX_RETRIES; i++) {
    try {
      const response = await fetch(
        `https://api.artic.edu/api/v1/artworks?&limit=6&page=${
          pageNum + i
        }&fields=id,image_id,title`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const validatedData = responseSchema.safeParse(data);

      if (validatedData.success) {
        return {
          images: processAndPairImages(validatedData.data as APIResponse),
          pageNum: pageNum + i,
        };
      } else {
        console.error(
          "Invalid response format, retrying...",
          validatedData.error
        );
        lastError = new Error("Invalid response format");
      }
    } catch (e) {
      lastError = e instanceof Error ? e : new Error(String(e));
      console.error(`Retry ${i + 1}/${MAX_RETRIES} failed:`, lastError.message);
    }
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY));
  }

  throw new Error(
    `Failed to get valid response after ${MAX_RETRIES} attempts. Last error: ${
      lastError?.message
    }`
  );
};

export const fetchImages = async (
  pageNum: number
): Promise<{ images: PairedImage[]; pageNum: number }> => {
  const data = await fetchArtworksWithRetry(pageNum);
  return data;
};
