"use client";

import { useEffect } from "react";
import { TriangleAlert } from "lucide-react";
import Container from "../components/ui/Container";
import EmptyState from "../components/ui/EmptyState";
import Button from "../components/ui/Button";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="py-20">
      <EmptyState
        icon={TriangleAlert}
        title="Something went wrong"
        description="We hit a problem loading this page. Please try again."
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={() => reset()}>Try again</Button>
          <Button href="/" variant="secondary">
            Go home
          </Button>
        </div>
      </EmptyState>
    </Container>
  );
}