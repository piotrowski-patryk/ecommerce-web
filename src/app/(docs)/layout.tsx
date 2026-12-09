import { Suspense } from "react";

export default function Layout({ children, navigation }: LayoutProps<"/">) {
  return (
    <div className="mx-auto grid w-full max-w-page items-start gap-y-8 py-8 min-[961px]:grid-cols-[300px_minmax(0,1fr)]">
      <Suspense fallback={null}>
        <aside className="px-6 min-[961px]:sticky min-[961px]:top-8 min-[961px]:max-h-[calc(100dvh-4rem)] min-[961px]:overflow-y-auto min-[961px]:px-3">
          {navigation}
        </aside>

        <main className="grid min-w-0 items-start gap-y-8 min-[1200px]:grid-cols-[minmax(0,1fr)_auto]">
          {children}
        </main>
      </Suspense>
    </div>
  );
}
