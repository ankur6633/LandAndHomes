import React from "react";
import buildingImg from "../../../../public/image/tower.webp"; // adjust if your file is named differently

/**
 * ImageHero Component
 * @param {string} [src]      - Custom image path (optional, defaults to Rectangle.png)
 * @param {string} [alt]      - Image alt text (optional, defaults to "Building")
 * @param {string} [className] - Extra Tailwind classes (optional)
 */
export default function ImageHero({
  src = buildingImg.src,
  alt = "Building",
  className = "",
}) {
  return (
    <div className="relative w-full h-[350px] sm:h-[420px]  mt-10 md:h-full rounded-2xl overflow-hidden bg-gray-100">
      <img
        alt={alt}
        loading="lazy"
        decoding="async"
        src={src}
        className={`object-cover w-full h-full absolute inset-0 ${className}`}
        style={{ color: "transparent" }}
        sizes="100vw"
      />
    </div>
  );
}
