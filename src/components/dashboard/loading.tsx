import { Skeleton } from '@/components/ui/skeleton';

export function LoadingView() {
  return (
    <div className="min-h-screen flex">
      {/* 侧边栏骨架 */}
      <div className="w-64 border-r bg-card p-4 space-y-4">
        <Skeleton className="h-10 w-10 mx-auto" />
        <Skeleton className="h-9 w-full" />
        <div className="flex items-center gap-3">
          <Skeleton className="w-10 h-10 rounded-full" />
          <div className="space-y-2 flex-1">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-3 w-2/3" />
          </div>
        </div>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-9 w-full rounded-lg" />
          ))}
        </div>
      </div>
      {/* 内容区骨架 */}
      <div className="flex-1 p-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <Skeleton className="w-32 h-7" />
              <Skeleton className="w-20 h-4" />
            </div>
            <Skeleton className="w-36 h-9" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-64 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
