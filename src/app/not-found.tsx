import { Button, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="grain flex min-h-[80svh] items-center bg-ink pt-[var(--header-h)] text-chalk">
      <Container className="text-center">
        <p className="eyebrow text-gold-400">404</p>
        <h1 className="display mt-6 text-6xl sm:text-7xl">This path isn&rsquo;t paved yet</h1>
        <p className="mx-auto mt-6 max-w-md text-mist">The page you are looking for has moved or does not exist.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/">Back to home</Button>
          <Button href="/products" variant="outline">Browse products</Button>
        </div>
      </Container>
    </section>
  );
}
