import { ButtonLink, Eyebrow } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div aria-hidden="true" className="blueprint absolute inset-0" />
      <div className="wrap relative py-28 lg:py-40">
        <Eyebrow tone="dark">Error 404</Eyebrow>
        <h1 className="display-1 mt-6 max-w-[14ch]">This page is out of tolerance.</h1>
        <p className="mt-6 max-w-xl text-lg text-navy-200">The page you are looking for has moved or does not exist. Try the product catalogue or go back to the home page.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="/" size="lg">
            Back to home
          </ButtonLink>
          <ButtonLink href="/products" variant="outline-light" size="lg">
            Product catalogue
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
