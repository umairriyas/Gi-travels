import { client } from "../lib/sanity";
import HeroClient from "./HeroClient";

type Slide = {
  image: string;
  alt?: string;
  eyebrow?: string;
  headline: string;
  subheadline?: string;
  ctaText?: string;
  ctaLink?: string;
};

async function getSlides(): Promise<Slide[] | undefined> {
  const query = `*[_type == "heroSection"][0]{
    slides[]{
      "image": image.asset->url,
      "alt": image.alt,
      eyebrow,
      headline,
      subheadline,
      ctaText,
      ctaLink
    }
  }`;
  const data = await client.fetch(query);
  return data?.slides;
}

export default async function Hero() {
  const slides = await getSlides();
  return <HeroClient slides={slides} />;
}
