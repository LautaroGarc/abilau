import Image from "next/image";

type PolaroidProps = {
  src?: string;
  alt: string;
  date: string;
  rotate?: number;
  className?: string;
};

export default function Polaroid({
  src,
  alt,
  date,
  rotate = -4,
  className = "w-64 sm:w-72",
}: PolaroidProps) {
  return (
    <div
      className={`flex flex-col bg-white p-3 pb-6 shadow-2xl ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-br from-zinc-300 via-zinc-200 to-zinc-400">
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(min-width: 640px) 288px, 256px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-zinc-500">
            <CameraIcon />
          </div>
        )}
      </div>
      {date && (
        <p className="mt-3 text-center text-sm tracking-wide text-black/60">
          {date}
        </p>
      )}
    </div>
  );
}

function CameraIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      className="h-10 w-10"
    >
      <path
        d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="13" r="3.2" />
    </svg>
  );
}
