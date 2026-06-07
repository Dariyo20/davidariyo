import SectionHeading from "./SectionHeading";

// About content. Confident, plain, no filler. Neutral wrapper so pages control spacing.
export default function About() {
  return (
    <div>
      <SectionHeading label="About" title="Who I am" />

      <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
        <p>
          I am a Lagos-based engineer who ships solo, fast, and end to end. I
          build for scale and I am comfortable owning a system from
          architecture to deployment.
        </p>
        <p>
          I am a final-year Sociology student at the University of Lagos. Most
          of what I know about software I learned by building real systems that
          people depend on every day.
        </p>
      </div>
    </div>
  );
}
