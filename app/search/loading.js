import Container from "../../components/ui/Container";
import Skeleton from "../../components/ui/Skeleton";
import BreedGridSkeleton from "../../components/breeds/BreedGridSkeleton";

export default function Loading() {
  return (
    <>
      <section className="border-b border-ink/5 bg-white py-12">
        <Container>
          <Skeleton className="h-4 w-20" />
          <Skeleton className="mt-4 h-10 w-72 max-w-full" />
          <Skeleton className="mt-6 h-12 w-full max-w-xl rounded-full" />
        </Container>
      </section>
      <Container className="py-10">
        <BreedGridSkeleton count={4} />
      </Container>
    </>
  );
}