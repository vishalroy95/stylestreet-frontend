import Button from "../components/ui/Button";

export default function NotFoundPage() {
  return (
    <section className="container-page section-space text-center">
      <p className="eyebrow">404</p>
      <h1 className="page-title">This page is out of style.</h1>
      <p className="mt-5 text-black/55">
        The page you requested could not be found.
      </p>
      <Button to="/" className="mt-8">
        Back to home
      </Button>
    </section>
  );
}
