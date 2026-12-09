export default function Example({ children }: React.PropsWithChildren) {
  return (
    <div className="not-prose my-5 flex flex-wrap items-center justify-center gap-3 leading-normal">
      {children}
    </div>
  );
}
