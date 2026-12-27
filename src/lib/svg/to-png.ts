const PNG_SCALE = 4;

export async function toPng(svg: string): Promise<Blob> {
  const still = svg
    .replace(/<style>.*?<\/style>/, "")
    .replace(/width="(\d+)" height="(\d+)"/, (_, w, h) => `width="${w * PNG_SCALE}" height="${h * PNG_SCALE}"`);
  const image = new Image();
  image.src = `data:image/svg+xml,${encodeURIComponent(still)}`;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;
  canvas.getContext("2d")!.drawImage(image, 0, 0);
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("The browser made no PNG"))), "image/png"),
  );
}
