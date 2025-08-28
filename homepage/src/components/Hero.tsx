export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-28 lg:py-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight">
            Where Science
            <br />
            Meets Everyday
            <br />
            Beauty
          </h1>
          <div className="mt-8">
            <a className="inline-block rounded-full bg-ink text-white px-6 py-3 text-sm tracking-wide hover:bg-black transition" href="#shop">Shop Now</a>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <div className="aspect-[3/4] w-full rounded-2xl bg-sand-200 flex items-center justify-center">
            <span className="text-sand-500">Product Visual</span>
          </div>
        </div>
      </div>
    </section>
  )
}

