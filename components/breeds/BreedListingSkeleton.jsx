import Container from "../ui/Container";
import Skeleton from "../ui/Skeleton";
import BreedGridSkeleton from "./BreedGridSkeleton";

export default function BreedListingSkeleton() {
  return (
    <>
      <section className="border-b border-ink/5 bg-white py-12">
        <Container>
          <Skeleton className="h-4 w-28" />
          <Skeleton className="mt-4 h-10 w-80 max-w-full" />
          <Skeleton className="mt-4 h-5 w-full max-w-xl" />
        </Container>
      </section>
      <Container className="py-10">
        <Skeleton className="h-24 w-full rounded-3xl" />
        <div className="mt-8">
          <BreedGridSkeleton />
        </div>
      </Container>
    </>
  );
}