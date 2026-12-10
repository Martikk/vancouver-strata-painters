import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import { faqs } from "@/content/site";
import { reveal } from "@/lib/reveal";

export default function Faq() {
  return (
    <Section
      id="faq"
      tone="surface"
      eyebrow="FAQ"
      title="Questions councils ask before they vote"
      aside={
        <Button href="#quote" variant="secondary" track="request_quote" trackLocation="faq">
          Ask us something else
        </Button>
      }
    >
      <div className="max-w-[52rem]" {...reveal(0)}>
        <Accordion name="faq" items={faqs} />
      </div>
    </Section>
  );
}
