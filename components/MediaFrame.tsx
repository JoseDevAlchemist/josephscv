import Image from "next/image";
import { mediaDimensions, mediaExists, mediaUrl } from "@/lib/media";

type MediaFrameProps = {
  file: string;
  name: string;
  alt: string;
  variant?: "card" | "phone" | "full";
  priority?: boolean;
};

export function MediaFrame({
  file,
  name,
  alt,
  variant = "card",
  priority = false,
}: MediaFrameProps) {
  const exists = mediaExists(file);
  const dimensions = exists ? mediaDimensions(file) : null;
  const className = `frame frame-${variant}`;

  if (!exists || !dimensions) {
    return (
      <div className={className}>
        <div className="frame-empty">
          <span>{name}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <Image
        src={mediaUrl(file)}
        alt={alt}
        width={dimensions.width}
        height={dimensions.height}
        priority={priority}
        className={variant === "full" ? "frame-image-full" : "frame-image-crop"}
      />
    </div>
  );
}
