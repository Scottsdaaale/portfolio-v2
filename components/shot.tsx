"use client";

import Image, { type ImageProps } from "next/image";
import SIZES from "@/lib/image-sizes.json";

type Props = Omit<ImageProps, "src" | "loader" | "width"> & { name: string; width: number };

/** An image whose sizes were all made ahead of time by scripts/make-images.mjs. `width` is the full image's width. */
export function Shot({ name, width, alt, ...rest }: Props) {
  const largest = SIZES.find((size) => size >= width) ?? SIZES[SIZES.length - 1];
  return (
    <Image
      {...rest}
      src={name}
      alt={alt}
      width={width}
      loader={({ width: wanted }) => {
        const size = SIZES.find((s) => s >= wanted) ?? largest;
        return `/img/${name}-${Math.min(size, largest)}.avif`;
      }}
    />
  );
}
