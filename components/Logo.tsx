import Image from "next/image";

type Props = { dark?: boolean; className?: string; priority?: boolean };

/** The original white PNG logo; tinted to ink on light backgrounds. */
export default function Logo({ dark = false, className = "", priority = false }: Props) {
  return (
    <Image
      src="/images/logo-white.png"
      alt="Seed Gardens"
      width={501}
      height={102}
      priority={priority}
      className={`h-auto select-none transition-[filter] duration-500 ${
        dark ? "[filter:brightness(0)_opacity(0.82)]" : ""
      } ${className}`}
    />
  );
}
