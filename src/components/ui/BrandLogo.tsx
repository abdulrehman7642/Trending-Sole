interface BrandLogoProps {
  className?: string;
  priority?: boolean;
}

export default function BrandLogo({ className = "h-12 w-12 sm:h-14 sm:w-14", priority = false }: BrandLogoProps) {
  return (
    <img
      src="/assets/trend-sole-uae-logo.jpeg"
      alt="TREND SOLE UAE Official Logo"
      width={1280}
      height={1280}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      className={`shrink-0 rounded-full object-cover object-center ${className}`}
    />
  );
}
