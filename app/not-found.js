import { SearchX } from "lucide-react";
import Container from "../components/ui/Container";
import EmptyState from "../components/ui/EmptyState";
import Button from "../components/ui/Button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Container className="py-20">
      <EmptyState
        icon={SearchX}
        title="We couldn’t find that page"
        description="The breed or page you’re looking for may have been moved or isn’t available. Try browsing our breeds instead."
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Button href="/dogs">Browse dogs</Button>
          <Button href="/cats" variant="secondary">
            Browse cats
          </Button>
          <Button href="/" variant="ghost">
            Go home
          </Button>
        </div>
      </EmptyState>
    </Container>
  );
}