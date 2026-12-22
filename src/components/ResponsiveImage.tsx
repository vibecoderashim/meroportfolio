import type { ImgHTMLAttributes } from "react";

interface ResponsiveImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "sizes" | "fetchPriority"> {
  basePath: string;
  widths: number[];
  sizes: string;
  width: number;
  height: number;
  alt: string;
  priority?: boolean;
}

export default function ResponsiveImage({
  basePath,
  widths,
  sizes,
  width,
  height,
  alt,
  priority = false,
  className,
  ...rest
}: ResponsiveImageProps) {
  const avifSrcSet = widths.map((w) => `${basePath}-${w}.avif ${w}w`).join(", ");
  const webpSrcSet = widths.map((w) => `${basePath}-${w}.webp ${w}w`).join(", ");
  const fallbackSrc = `${basePath}-${widths[widths.length - 1]}.webp`;

  return (
    <picture>
      <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        src={fallbackSrc}
        width={width}
        height={height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className={className}
        {...rest}
      />
    </picture>
  );
}
