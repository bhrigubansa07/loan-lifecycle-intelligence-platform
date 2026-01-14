import Skeleton from "../ui/Skeleton";

export default function KPISkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-xl px-4 pt-4 pb-3"
        >
          <Skeleton className="h-7 w-7 rounded-lg" />
          <Skeleton className="mt-3 h-3 w-24" />
          <Skeleton className="mt-2 h-6 w-20" />
          <Skeleton className="mt-2 h-3 w-28" />
        </div>
      ))}
    </div>
  );
}
