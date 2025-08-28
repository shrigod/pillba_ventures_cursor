export default function Highlights() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="flex flex-col justify-center">
          <h2 className="font-display text-3xl sm:text-4xl mb-6">Science-Backed Solutions for Indian Skin</h2>
          <p className="text-base leading-7 text-neutral-600 max-w-xl">
            Formulated to protect against pollution, sun damage, and humidity. Empowered by science.
          </p>
        </div>
        <div>
          <div className="aspect-[4/5] w-full rounded-2xl bg-sand-200 flex items-center justify-center">
            <span className="text-sand-500">Moisturiser Visual</span>
          </div>
        </div>

        <div>
          <div className="aspect-square w-full rounded-2xl bg-sand-200 flex items-center justify-center">
            <span className="text-sand-500">DNA Icon</span>
          </div>
          <div className="mt-6">
            <a className="inline-block rounded-full bg-sand-300 text-ink px-6 py-3 text-sm tracking-wide hover:bg-sand-400 transition" href="#discover">Discover More</a>
          </div>
        </div>
        <div className="flex flex-col justify-center">
          <h3 className="font-display text-3xl sm:text-4xl mb-6">Beauty Meets Brain</h3>
          <p className="text-base leading-7 text-neutral-600 max-w-xl">
            We harness science-based ingredients to create transparent formulations.
          </p>
        </div>
      </div>
    </section>
  )
}

