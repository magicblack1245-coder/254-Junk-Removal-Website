interface LogoProps {
  className?: string;
  src?: string;
}

export default function Logo({ className = 'h-10 sm:h-11 w-auto', src = '/images/logo.png' }: LogoProps) {
  return (
    <img
      src={src}
      alt="254 Junk Removal logo"
      width={760}
      height={180}
      className={className}
      fetchPriority="high"
    />
  );
}
