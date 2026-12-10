import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="flex flex-1 items-center py-section">
        <Container width="prose">
          <p className="eyebrow">Page not found</p>
          <h1 className="mt-3 text-h2">That page doesn&apos;t exist</h1>
          <p className="mt-4 text-lead text-muted">
            The link may be out of date. Everything on this site is one click from the home page.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/">Go to the home page</Button>
            <Button href="/#quote" variant="secondary">
              Request a quote
            </Button>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
