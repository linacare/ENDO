import type { ImgHTMLAttributes } from "react";

type LotusIllustrationProps = ImgHTMLAttributes<HTMLImageElement>;

export function LotusIllustration({
  className,
  alt = "Иллюстрация женского здоровья",
  style,
  ...props
}: LotusIllustrationProps) {
  return (
    <img
      src="/IMG_4299.PNG"
      alt={alt}
      className={className}
      style={{
        width: "100%",
        height: "auto",
        objectFit: "contain",
        ...style,
      }}
      {...props}
    />
  );
}

export default LotusIllustration;
