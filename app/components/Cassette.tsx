import Image from "next/image";

type CassetteProps = {
  title: string;
  coverSrc?: string;
  href: string;
};

export default function Cassette({ title, coverSrc, href }: CassetteProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex w-full flex-col overflow-hidden rounded-xl border border-white/10 bg-zinc-900 transition hover:border-white/30 hover:bg-zinc-800"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-br from-zinc-700 via-zinc-800 to-black">
        {coverSrc ? (
          <Image
            src={coverSrc}
            alt={title}
            fill
            sizes="180px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-white/30">
            <MusicIcon />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-3">
        <span className="truncate text-sm font-medium">{title}</span>
        <SpotifyIcon className="h-4 w-4 shrink-0 text-[#1DB954] opacity-80 transition group-hover:opacity-100" />
      </div>

      <div className="flex items-center justify-center gap-8 border-t border-white/10 bg-black/40 px-4 py-2">
        <span className="h-3 w-3 rounded-full border border-white/30" />
        <span className="h-3 w-3 rounded-full border border-white/30" />
      </div>
    </a>
  );
}

function MusicIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      className="h-8 w-8"
    >
      <path d="M9 18V5l11-2v13" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </svg>
  );
}

function SpotifyIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0Zm5.52 17.34c-.24.36-.66.48-1.02.24-2.82-1.68-6.3-2.04-10.44-1.14-.42.12-.78-.18-.9-.54-.12-.42.18-.78.54-.9 4.56-1.02 8.4-.6 11.58 1.32.3.18.48.66.24 1.02Zm1.44-3.3c-.3.42-.84.6-1.26.3-3.24-1.98-8.16-2.58-11.94-1.38-.48.12-1.02-.12-1.14-.6-.12-.48.12-1.02.6-1.14 4.38-1.32 9.78-.66 13.5 1.56.36.18.54.78.24 1.26Zm.12-3.42c-3.84-2.28-10.26-2.52-13.92-1.38-.6.18-1.2-.18-1.38-.72-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.72 1.62.54.3.72 1.02.42 1.56-.3.48-1.02.66-1.56.3Z" />
    </svg>
  );
}
