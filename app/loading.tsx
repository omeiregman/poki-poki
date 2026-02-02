import Skeleton from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="text-center py-12">
        <Skeleton className="h-12 w-48 mx-auto" />
        <Skeleton className="h-6 w-72 mx-auto mt-4" />
        <Skeleton className="h-10 max-w-md mx-auto mt-6" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-48 rounded-xl" />
        ))}
      </div>
    </div>
  );
}
