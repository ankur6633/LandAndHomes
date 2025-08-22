import React from 'react';
import logo from '../../../../public/image/Logo.jpg'; // Default logo

/**
 * HeaderLogo Component
 * @param {string} [src] - Custom logo path (optional, defaults to '../assets/logo.svg')
 * @param {string} [alt] - Alt text (optional)
 * @param {string} [className] - Additional Tailwind classNames (optional)
 */
export default function HeaderLogo({ src = logo.src , alt = "Logo", className = "  " }) {
  return (
    <img
      alt={alt}
      loading="lazy"
      width={120}
      height={40}
      decoding="async"
      className={`object-contain cursor-pointer block ${className}`}
      src={src}
      style={{ color: "transparent" }}
    />
  );
}
