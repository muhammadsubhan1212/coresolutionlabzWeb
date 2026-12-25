import Image from "next/image";
import { cn } from "@/lib/utils";

export function Phone({
  src,
  alt,
  sizes = "240px",
  priority = false,
  className,
}: {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("rounded-[1.9rem] bg-[#020817] p-[6px] shadow-[0_28px_50px_-18px_rgba(2,8,23,0.6)] ring-1 ring-white/20", className)}>
      <div className="relative aspect-[600/1170] overflow-hidden rounded-[1.55rem] bg-white">
        <Image src={`/assets/work/${src}.webp`} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}
