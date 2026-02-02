import Skeleton from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="flex flex-col items-center gap-8 py-8 max-w-4xl mx-auto px-6">
      <Skeleton className="self-start h-6 w-32" />
      <div className="flex flex-col items-center gap-4">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="w-[280px] h-[280px]" />
      </div>
      <div className="w-full">
        <Skeleton className="h-8 w-24 mb-4" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
