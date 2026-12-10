import Link from "next/link";
import Polaroid from "./Polaroid";

export default function PolaroidSlide() {
  return (
    <div className="flex h-full w-full items-center justify-center px-6">
      <Link href="/album" className="group flex flex-col items-center gap-5">
        <div className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.02] group-active:scale-95">
          <Polaroid
            src="/fotos/amor.webp"
            alt="Abi y Lau"
            date="21.06.2026"
            rotate={-4}
          />
        </div>
        <span className="text-xs uppercase tracking-widest text-white/40 transition group-hover:text-white/70">
          Tocá la foto para ver el álbum
        </span>
      </Link>
    </div>
  );
}
