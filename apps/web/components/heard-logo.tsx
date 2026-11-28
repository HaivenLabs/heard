type HeardLogoProps = {
  className?: string;
};

export function HeardLogo({ className = "" }: HeardLogoProps) {
  return (
    <img className={`heard-logo block h-[3.75rem] w-auto ${className}`} src="/brand/heard_logo_notext.svg" alt="heard." />
  );
}
