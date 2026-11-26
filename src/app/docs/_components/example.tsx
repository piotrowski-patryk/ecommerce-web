export default function Example({ children }: React.PropsWithChildren) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {children}
    </div>
  );
}
