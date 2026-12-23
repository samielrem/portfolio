import { site } from "@/data/site";
import { FadeIn } from "@/components/motion/fade-in";

export function Resume() {
  return (
    <section
      id="resume"
      className="scroll-mt-16 border-t border-border/70 px-6 py-10 sm:px-8 sm:py-12"
    >
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-[7.5rem_minmax(0,42rem)] md:items-start md:gap-x-10">
        <FadeIn>
          <h2 className="text-sm tracking-wide text-muted-foreground">
            Resume
          </h2>
        </FadeIn>
        <FadeIn delayMs={80}>
          <div className="mb-3 flex justify-end">
            <a
              href={site.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-foreground transition-opacity hover:opacity-60"
            >
              Open PDF
              <span aria-hidden> →</span>
            </a>
          </div>
          <div className="overflow-hidden border border-border/80 bg-white">
            <iframe
              title={`${site.name} resume`}
              src={site.resumeUrl}
              className="h-[75vh] w-full bg-white md:hidden"
            />
            <iframe
              title={`${site.name} resume`}
              src={`${site.resumeUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
              className="hidden aspect-[612/1008] w-full bg-white md:block"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
