import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-6 pt-24">
      <p className="text-xs uppercase tracking-[0.24em] text-gold mb-3">404</p>
      <h1 className="font-serif text-4xl sm:text-6xl text-espresso mb-4">
        Thread not found.
      </h1>
      <p className="text-sm text-espresso/70 max-w-md mb-8">
        The page you are looking for has moved or no longer exists.
      </p>
      <Link
        href="/"
        className="px-7 py-3.5 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.16em]"
      >
        Return to Atelier
      </Link>
    </div>
  );
}
