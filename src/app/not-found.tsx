import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="bg-gradient-to-b from-sky-50 to-white">
      <div className="wrap py-24 text-center lg:py-32">
        <p className="label text-brand">Error 404</p>
        <h1 className="display-1 mt-4">Page not found</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg">The page you are looking for has moved or does not exist.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" size="lg">
            Back to home
          </ButtonLink>
          <ButtonLink href="/products" variant="outline" size="lg">
            Product catalogue
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
