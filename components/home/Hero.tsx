import { Container } from "@/components/ui/Container";
import { PhotoHero } from "@/components/ui/PhotoHero";
import { hero, heroSlider } from "@/content/home";
import { ImageSlider } from "./ImageSlider";

/** Photo header with animated heading, then the auto image slider below it. */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative pb-12 sm:pb-16">
      {/* To change the photo, upload a new file to public/images/home/ with a new name and update src here */}
      <PhotoHero
        src="/images/home/home-hero-df7be320.webp"
        alt="Canadian flag at dusk above a lake, with the Rocky Mountains, the Toronto skyline and Québec City"
        title={hero.title}
        headingId="hero-title"
        cta={hero.cta}
        imageClassName="object-[70%_center]"
      />

      <Container className="relative mt-10 sm:mt-14 lg:px-12">
        <ImageSlider slides={heroSlider} label="Study in Canada to PR: roadmap and province data" />
      </Container>
    </section>
  );
}
