export default function Layout({ children }) {
    return (
      <div className="max-w-4xl mx-auto px-4">
        <main className="py-6">{children}</main>
      </div>
    );
  }
  