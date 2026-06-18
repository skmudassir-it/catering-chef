import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

export default function NotFound() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-xl px-4 text-center">
        <div className="text-8xl font-bold text-muted mb-4">404</div>
        <h1 className="text-2xl font-bold tracking-tight mb-2">Page Not Found</h1>
        <p className="text-muted-foreground mb-8">
          Looks like this dish isn&apos;t on the menu. Let&apos;s get you back to something delicious.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/" className="inline-flex">
            <Button>
              <FontAwesomeIcon icon={faArrowLeft} className="mr-2 size-4" />
              Back Home
            </Button>
          </Link>
          <Link href="/services" className="inline-flex">
            <Button variant="outline">Browse Services</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
