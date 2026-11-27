import Image from "next/image";

/** Header lock-up: HW monogram + HAEPKLEW wordmark. */
export function Logo({ tone = "ink" }: { tone?: "ink" | "white" }) {
  return (
    <span className="inline-flex items-center gap-2">
      <Image
        src={tone === "white" ? "/brand/hw-white.png" : "/brand/hw-black.png"}
        alt=""
        width={30}
        height={27}
        className="h-[22px] w-auto"
        preload
      />
      <span className="text-[17px] font-semibold tracking-[0.12em]">HAEPKLEW</span>
    </span>
  );
}

/** Giant footer wordmark, à la reference. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <p
      aria-hidden
      className={`display select-none text-[clamp(64px,15.5vw,240px)] pb-[0.14em] leading-[0.8] tracking-[-0.06em] ${className}`}
    >
      haepklew.
    </p>
  );
}
