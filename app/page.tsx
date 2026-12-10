import Carousel from "./components/Carousel";
import CountdownSlide from "./components/CountdownSlide";
import PolaroidSlide from "./components/PolaroidSlide";
import CassetteSlide from "./components/CassetteSlide";
import LetterSlide from "./components/LetterSlide";

export default function Home() {
  return (
    <Carousel>
      <CountdownSlide />
      <PolaroidSlide />
      <CassetteSlide />
      <LetterSlide />
    </Carousel>
  );
}
