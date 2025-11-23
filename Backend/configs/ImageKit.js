import ImageKit from "@imagekit/nodejs";

export const Imagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});
