import Image from "next/image";
import { mediaDimensions, mediaExists, mediaUrl } from "@/lib/media";

type MediaFrameProps = {
  file: string;
  alt: string;
  variant?: "card" | "contain" | "phone" | "full";
  priority?: boolean;
};

export function MediaFrame({
  file,
  alt,
  variant = "card",
  priority = false,
}: MediaFrameProps) {
  if (!mediaExists(file)) return null;
  const dimensions = mediaDimensions(file);
  if (!dimensions) return null;

  const imageClass =
    variant === "full"
      ? "frame-image-full"
      : variant === "contain"
        ? "frame-image-contain"
        : "frame-image-crop";

  return (
    <div className={`frame frame-${variant}`}>
      <Image
        src={mediaUrl(file)}
        alt={alt}
        width={dimensions.width}
        height={dimensions.height}
        priority={priority}
        className={imageClass}
      />
    </div>
  );
}
