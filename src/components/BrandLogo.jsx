export default function BrandLogo({ className = "", ...props }) {
  return (
    <img
      src="/logo.svg"
      alt="LAZIRLAZIAFDIZAM — ARCHIVE FILM DIZAM"
      className={`brand-logo ${className}`}
      decoding="async"
      {...props}
    />
  );
}
