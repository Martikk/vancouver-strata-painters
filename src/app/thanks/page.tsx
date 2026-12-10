import type { Metadata } from "next";
import { CircleCheck } from "lucide-react";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

// Shown after the form is posted without JavaScript.
export const metadata: Metadata = {
  title: "Request received",
  robots: { index: false, follow: false },
  alternates: { canonical: "/thanks" },
};

export default function ThanksPage() {
  return (
    <>
      <Header />
      <main id="main" className="flex flex-1 items-center py-section">
        <Container width="prose">
          <CircleCheck className="h-10 w-10 text-success" aria-hidden="true" />
          <h1 className="mt-4 text-h2">Request received</h1>
          <p className="mt-4 text-lead text-muted">
            We&apos;ll follow up within one business day to schedule a walkthrough for your
            building.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/summary">Get the one-page council summary</Button>
            <Button href="/" variant="secondary">
              Back to the home page
            </Button>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
