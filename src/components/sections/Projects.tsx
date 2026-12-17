import BeforeAfter from "@/components/ui/BeforeAfter";
import Card from "@/components/ui/Card";
import Picture from "@/components/ui/Picture";
import { PlaceholderTag } from "@/components/ui/Placeholder";
import Section from "@/components/ui/Section";
import { projects } from "@/content/site";
import { reveal } from "@/lib/reveal";

const SIZES = "(min-width: 1200px) 560px, (min-width: 768px) 46vw, 100vw";

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Recent suites and common areas"
      intro="Drag the handle, or focus it and use the arrow keys, to compare before and after."
    >
      <ul className="grid-12">
        {projects.map((project, index) => (
          <Card
            as="li"
            key={project.slug}
            className="overflow-hidden p-3 md:col-span-6"
            {...reveal(index)}
          >
            <div data-reveal="coat">
              <BeforeAfter
                label={project.buildingType}
                before={
                  <Picture
                    name={project.before}
                    alt={`Before: ${project.buildingType}`}
                    sizes={SIZES}
                    placeholderLabel={`Before photo (images-src/${project.before}.jpg)`}
                  />
                }
                after={
                  <Picture
                    name={project.after}
                    alt={`After: ${project.buildingType}`}
                    sizes={SIZES}
                    placeholderLabel={`After photo (images-src/${project.after}.jpg)`}
                  />
                }
              />
            </div>
            <div className="p-3 pt-5 md:p-5">
              {project.placeholder && (
                <PlaceholderTag>Placeholder case study</PlaceholderTag>
              )}
              <dl className="mt-3 grid grid-cols-2 gap-3 text-small">
                <div className="col-span-2">
                  <dt className="eyebrow">Job</dt>
                  <dd className="mt-0.5 text-body font-semibold">
                    {project.buildingType}
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow">Location</dt>
                  <dd className="mt-0.5 text-muted">{project.location}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Scope</dt>
                  <dd className="mt-0.5 text-muted">{project.scope}</dd>
                </div>
              </dl>
            </div>
          </Card>
        ))}
      </ul>
    </Section>
  );
}
