import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-svh max-w-7xl flex-col justify-center px-5 pt-24 sm:px-8">
      <p className="mb-3 font-display text-xs uppercase tracking-[.45em] text-ember">404 · Lost in the ashes</p>
      <h1 className="font-display text-4xl font-bold uppercase tracking-widest text-bone sm:text-6xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-ash">
        This page doesn&apos;t exist. Use the navigation bar above, or head back to the main arena.
      </p>
      <Link
        href="/"
        className="mt-8 w-fit border border-ember bg-ember/15 px-7 py-3 font-display text-sm uppercase tracking-widest text-bone transition hover:bg-ember hover:shadow-[0_0_24px_rgb(255_77_26/0.5)]"
      >
        Back to home
      </Link>
    </section>
  )
}
