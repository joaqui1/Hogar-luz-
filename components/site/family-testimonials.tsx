const [featured, ...testimonials] = [
  {
    author: "@santuccimarisa",
    quote:
      "Me encanta todo lo que hacen con las personas mayores, me siento feliz porque veo a mi mamá tranquila y disfrutando de lo que hace.",
  },
  {
    author: "@miss.chona",
    quote: "Las palabras no alcanzan para describir cuánto agradezco el amor con qué recibieron y acompañaron a papá.",
  },
  {
    author: "@anto_ven2",
    quote: "Nuestro paso por allí fue lo mejor que nos pasó.",
  },
]

export function FamilyTestimonials() {
  return (
    <section id="testimonios" aria-labelledby="titulo-testimonios" className="section-pad scroll-mt-28 bg-[#F6F0E5]">
      <div className="site-container">
        <h2 id="titulo-testimonios" className="font-heading text-display font-semibold text-[#263D34]">
          Lo que cuentan las familias
        </h2>
        <p className="mt-3 text-base leading-7 text-[#4F6055]">Comentarios que nos dejaron en redes sociales.</p>

        <div className="mt-8 grid overflow-hidden rounded-3xl border border-[#DDD4C2] bg-[#FFFDF8] md:grid-cols-[1.15fr_1fr]">
          <figure className="flex flex-col justify-center bg-[#EAECDC] px-6 py-8 sm:px-9 sm:py-10 lg:px-11">
            <span aria-hidden="true" className="-mb-2 font-heading text-7xl leading-none text-[#985436]">“</span>
            <blockquote className="font-heading text-[clamp(1.32rem,2.35vw,1.95rem)] leading-snug text-[#263D34]">
              <p>{featured.quote}</p>
            </blockquote>
            <figcaption className="mt-5 text-sm font-extrabold text-[#3C5345]">{featured.author}</figcaption>
          </figure>

          <div className="divide-y divide-[#E8DFD0] px-6 sm:px-9 md:grid md:grid-rows-2">
            {testimonials.map(({ author, quote }) => (
              <figure key={author} className="flex flex-col justify-center py-6 lg:py-7">
                <blockquote className="text-lg leading-relaxed text-[#31453D]">
                  <p>“{quote}”</p>
                </blockquote>
                <figcaption className="mt-3 text-sm font-extrabold text-[#3C5345]">{author}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
