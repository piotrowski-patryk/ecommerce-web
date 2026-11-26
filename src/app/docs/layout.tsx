export default function Layout({ children }: LayoutProps<"/docs">) {
  return (
    <main className="container">
      {children}
    </main>
  );
}
