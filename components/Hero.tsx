import Image from "next/image";

export default function Hero() {
  return (
    <section id="top" className="relative pt-28 pb-14 px-6 overflow-hidden petal-bg">
      {/* signature: oversized, faint bear silhouette echoing the logo, like the floral wall behind the real logo */}
      <div
        className="pointer-events-none absolute -right-16 -top-6 w-72 h-72 sm:w-96 sm:h-96 opacity-[0.07] rotate-[8deg]"
        aria-hidden="true"
      >
        <Image src="/logo-lea.png" alt="" fill className="object-contain" />
      </div>

      <div className="relative mx-auto max-w-3xl flex flex-col items-center text-center">
        <div className="relative w-24 h-32 sm:w-28 sm:h-36 mb-6">
          <Image
            src="/logo-lea.png"
            alt="Léa Cafetería"
            fill
            className="object-contain drop-shadow-sm"
            priority
          />
        </div>

        <p className="font-body text-[0.7rem] font-semibold tracking-[0.3em] uppercase text-dorado-deep mb-3">
          Café de especialidad · Concepción
        </p>

        <h1 className="font-display text-4xl sm:text-5xl leading-[1.05] text-rosa-deep">
          Tu rincón dulce
          <br />
          en Strip Open Lomas, Concepción
        </h1>

        <p className="mt-4 max-w-md text-sm sm:text-base text-carbon/70 leading-relaxed">
          Café de grano, desayunos, tortas hechas en casa y sandwiches con
          identidad propia. Elige, personaliza y pide — directo a nuestro
          WhatsApp.
        </p>

        <div className="mt-7 flex items-center gap-2 text-xs text-carbon/55">
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
            <path d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm0 9.5A2.5 2.5 0 1112 6a2.5 2.5 0 010 5.5z" />
          </svg>
          Ramón Carrasco 99, Strip Open Lomas, Concepción
        </div>
      </div>
    </section>
  );
}
