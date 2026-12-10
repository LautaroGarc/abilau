import Cassette from "./Cassette";

// Editar acá: título de cada canción, portada (coverSrc, opcional) y el link de Spotify.
const cassettes = [
  { title: "White Lines", href: "https://open.spotify.com/intl-es/track/1xBGdIV6NH94vr808DT0Yh?si=5c72f76b6fff448a", cover: "https://i.scdn.co/image/ab67616d0000b273c5b4082a6636bb067532b484" },
  { title: "Heaven Can Wait", href: "https://open.spotify.com/intl-es/track/1AZXNAVDD9ZFIEKySgflFz?si=d1d4a0246b6f4c6e", cover: "https://i.scdn.co/image/ab67616d0000b27376bfd700e0c47fae7f2c7b75" },
  { title: "Tie That Binds", href: "https://open.spotify.com/intl-es/track/1XsRwo2it6QHdV2OiT6IzF?si=653269c29046407f", cover: "https://i.scdn.co/image/ab67616d0000b27322dfcfcc0742f339986d20cb" },
  { title: "Bound 2", href: "https://open.spotify.com/intl-es/track/3sNVsP50132BTNlImLx70i?si=195cc91de5b4457e", cover: "https://i.scdn.co/image/ab67616d0000b2731dacfbc31cc873d132958af9" },
];

export default function CassetteSlide() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-8 px-6">
      <div className="grid w-full max-w-sm grid-cols-2 gap-4 sm:max-w-md">
        {cassettes.map((c) => (
          <Cassette key={c.title} coverSrc={c.cover} title={c.title} href={c.href} />
        ))}
      </div>
    </div>
  );
}
