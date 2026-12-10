import Link from "next/link";
import Polaroid from "../components/Polaroid";

// Fotos servidas desde public/fotos. Agregar/sacar acá para actualizar el álbum.
const photos = [
  { src: "/fotos/IMG-20251013-WA0013.webp", date: "13.10.2025", rotate: -4 },
  { src: "/fotos/IMG-20251013-WA0014.webp", date: "13.10.2025", rotate: 3 },
  { src: "/fotos/IMG-20251013-WA0016.webp", date: "13.10.2025", rotate: -2 },
  { src: "/fotos/IMG-20251013-WA0018.webp", date: "13.10.2025", rotate: 5 },
  { src: "/fotos/IMG-20251101-WA0014.webp", date: "01.11.2025", rotate: -3 },
  { src: "/fotos/IMG-20251206-WA0096.webp", date: "06.12.2025", rotate: 2 },
  { src: "/fotos/IMG-20251206-WA0139.webp", date: "06.12.2025", rotate: 4 },
  { src: "/fotos/IMG-20251206-WA0145.webp", date: "06.12.2025", rotate: -5 },
  { src: "/fotos/IMG-20251206-WA0147.webp", date: "06.12.2025", rotate: -4 },
  { src: "/fotos/IMG-20251206-WA0151.webp", date: "06.12.2025", rotate: 3 },
  { src: "/fotos/IMG-20251206-WA0153.webp", date: "06.12.2025", rotate: -2 },
  { src: "/fotos/IMG-20251206-WA0155.webp", date: "06.12.2025", rotate: 5 },
  { src: "/fotos/IMG-20251206-WA0169.webp", date: "06.12.2025", rotate: -3 },
  { src: "/fotos/IMG-20251206-WA0186.webp", date: "06.12.2025", rotate: 2 },
  { src: "/fotos/IMG-20251206-WA0187.webp", date: "06.12.2025", rotate: 4 },
  { src: "/fotos/IMG-20251206-WA0191.webp", date: "06.12.2025", rotate: -5 },
  { src: "/fotos/IMG-20251206-WA0193.webp", date: "06.12.2025", rotate: -4 },
  { src: "/fotos/IMG-20251206-WA0196.webp", date: "06.12.2025", rotate: 3 },
  { src: "/fotos/IMG-20251206-WA0197.webp", date: "06.12.2025", rotate: -2 },
  { src: "/fotos/IMG-20251206-WA0198.webp", date: "06.12.2025", rotate: 5 },
  { src: "/fotos/IMG-20251206-WA0199.webp", date: "06.12.2025", rotate: -3 },
  { src: "/fotos/IMG-20251224-WA0045.webp", date: "24.12.2025", rotate: 2 },
  { src: "/fotos/IMG-20260105-WA0032.webp", date: "05.01.2026", rotate: 4 },
  { src: "/fotos/IMG-20260105-WA0033.webp", date: "05.01.2026", rotate: -5 },
  { src: "/fotos/IMG-20260105-WA0034.webp", date: "05.01.2026", rotate: -4 },
  { src: "/fotos/IMG-20260105-WA0035.webp", date: "05.01.2026", rotate: 3 },
  { src: "/fotos/IMG-20260105-WA0036.webp", date: "05.01.2026", rotate: -2 },
  { src: "/fotos/IMG-20260105-WA0037.webp", date: "05.01.2026", rotate: 5 },
  { src: "/fotos/IMG-20260504-WA0007.webp", date: "04.05.2026", rotate: -3 },
  { src: "/fotos/IMG-20260517-WA0006.webp", date: "17.05.2026", rotate: 2 },
  { src: "/fotos/IMG-20260517-WA0007.webp", date: "17.05.2026", rotate: 4 },
  { src: "/fotos/IMG-20260517-WA0009.webp", date: "17.05.2026", rotate: -5 },
  { src: "/fotos/IMG-20260525-WA0004.webp", date: "25.05.2026", rotate: -4 },
  { src: "/fotos/IMG_20260529_093040.webp", date: "29.05.2026", rotate: 3 },
  { src: "/fotos/IMG_20260529_102355.webp", date: "29.05.2026", rotate: -2 },
  { src: "/fotos/IMG_20260529_102403.webp", date: "29.05.2026", rotate: 5 },
  { src: "/fotos/IMG_20260529_102417.webp", date: "29.05.2026", rotate: -3 },
  { src: "/fotos/IMG_20260529_102421.webp", date: "29.05.2026", rotate: 2 },
  { src: "/fotos/IMG_20260529_112736.webp", date: "29.05.2026", rotate: 4 },
  { src: "/fotos/IMG_20260529_155207.webp", date: "29.05.2026", rotate: -5 },
  { src: "/fotos/IMG_20260529_155209.webp", date: "29.05.2026", rotate: -4 },
  { src: "/fotos/IMG-20260530-WA0144.webp", date: "30.05.2026", rotate: 3 },
  { src: "/fotos/IMG-20260530-WA0146.webp", date: "30.05.2026", rotate: -2 },
  { src: "/fotos/IMG-20260530-WA0149.webp", date: "30.05.2026", rotate: 5 },
  { src: "/fotos/IMG-20260530-WA0152.webp", date: "30.05.2026", rotate: -3 },
  { src: "/fotos/IMG-20260530-WA0211.webp", date: "30.05.2026", rotate: 2 },
  { src: "/fotos/IMG-20260530-WA0212.webp", date: "30.05.2026", rotate: 4 },
  { src: "/fotos/IMG-20260530-WA0214.webp", date: "30.05.2026", rotate: -5 },
  { src: "/fotos/IMG-20260530-WA0215.webp", date: "30.05.2026", rotate: -4 },
  { src: "/fotos/IMG-20260530-WA0220.webp", date: "30.05.2026", rotate: 3 },
  { src: "/fotos/IMG-20260530-WA0221.webp", date: "30.05.2026", rotate: -2 },
  { src: "/fotos/IMG-20260530-WA0222.webp", date: "30.05.2026", rotate: 5 },
  { src: "/fotos/IMG-20260530-WA0223.webp", date: "30.05.2026", rotate: -3 },
  { src: "/fotos/IMG-20260530-WA0224.webp", date: "30.05.2026", rotate: 2 },
  { src: "/fotos/IMG-20260702-WA0015.webp", date: "02.07.2026", rotate: 4 },
  { src: "/fotos/6ecd63bf-fce9-4344-99e4-8e3b4b38cd56.webp", date: "03.07.2026", rotate: -2 },
  { src: "/fotos/IMG_20260703_090236.webp", date: "03.07.2026", rotate: -4 },
  { src: "/fotos/IMG_20260703_114439.webp", date: "03.07.2026", rotate: 3 },
  { src: "/fotos/amor.webp", date: "03.07.2026", rotate: 4 },
  { src: "/fotos/IMG-20260715-WA0011.webp", date: "15.07.2026", rotate: -2 },
  { src: "/fotos/IMG-20260715-WA0013.webp", date: "15.07.2026", rotate: 5 },
  { src: "/fotos/IMG-20260720-WA0028.webp", date: "20.07.2026", rotate: -3 },
  { src: "/fotos/IMG-20260720-WA0031.webp", date: "20.07.2026", rotate: 2 },
  {
    src: "/fotos/file_000000006efc720ea71e2cfe4cfdc45b.webp",
    date: "",
    rotate: -5,
  },
];

export default function AlbumPage() {
  return (
    <div className="flex min-h-dvh w-full flex-col items-center px-6 py-12 sm:py-16">
      <Link
        href="/"
        className="mb-10 self-start text-sm uppercase tracking-widest text-white/50 transition hover:text-white sm:mb-14"
      >
        ← Volver
      </Link>

      <h1 className="mb-12 text-3xl font-light tracking-wide sm:text-4xl">
        Nuestro álbum
      </h1>

      <div className="grid w-full max-w-4xl grid-cols-2 place-items-center gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-14 md:grid-cols-4">
        {photos.map((photo) => (
          <Polaroid
            key={photo.src}
            src={photo.src}
            alt="Abi y Lau"
            date={photo.date}
            rotate={photo.rotate}
            className="w-36 sm:w-44 md:w-52"
          />
        ))}
      </div>
    </div>
  );
}
