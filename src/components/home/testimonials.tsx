import type { Testimonial } from "@/data/testimonials";
import { RevealContainer } from "./reveal-container";
import { TestimonialSlider } from "./testimonial-slider";

function Quote({ item }: { item: Testimonial }) {
  return (
    <figure className="flex h-full flex-col justify-between gap-intro">
      <blockquote className="font-heading text-quote">
        <p>“{item.quote}”</p>
      </blockquote>
      <figcaption>
        <p>{item.name}</p>
        <p className="mt-1 text-text-inverse-secondary">{item.role}</p>
      </figcaption>
    </figure>
  );
}

export function Testimonials({ items }: { items: Testimonial[] }) {
  if (!items.length) return null;
  return (
    <section
      id="testimoni"
      className="inverse mt-section overflow-x-clip py-section [#proses+&]:mt-0"
    >
      <RevealContainer>
        <div className="page-grid items-end gap-y-glyph">
          <h2
            data-enter
            className="col-span-full max-w-[13ch] desktop:col-span-8"
          >
            Cerita dari rekan kerja kami.
          </h2>
          <p
            data-enter
            className="col-span-full max-w-description desktop:col-span-4"
          >
            Pengalaman bekerja bersama vourdev, dari konsultasi pertama sampai
            website dan aplikasinya dipakai.
          </p>
        </div>
        <TestimonialSlider>
          {items.map((item) => (
            <Quote key={item.id} item={item} />
          ))}
        </TestimonialSlider>
      </RevealContainer>
    </section>
  );
}
