import Image from "next/image";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-crema/90 backdrop-blur-md border-b border-rosa/15">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <Image
            src="/logo-lea.png"
            alt="Léa Cafetería"
            width={36}
            height={52}
            className="h-9 w-auto"
            priority
          />
          <span className="font-display text-lg tracking-tight text-rosa-deep leading-none">
            Léa
            <span className="block text-[0.55rem] font-body font-semibold tracking-[0.22em] text-carbon/60 uppercase -mt-0.5">
              Cafetería
            </span>
          </span>
        </a>

        <a
          href={`https://wa.me/56962447546`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 rounded-full border border-rosa/30 px-3.5 py-1.5 text-xs font-semibold text-rosa-deep hover:bg-rosa/10 transition-colors"
        >
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.149-.15.347-.391.521-.586.174-.198.232-.342.347-.57.116-.228.058-.42-.039-.57-.099-.149-.557-1.345-.764-1.844-.207-.499-.413-.421-.578-.421-.16 0-.346-.024-.531-.024-.184 0-.483.07-.737.351-.254.281-.967.95-.967 2.32 0 1.37 1.005 2.692 1.144 2.88.14.187 1.86 2.84 4.51 3.868 2.65 1.028 2.65.685 3.126.642.476-.043 1.538-.628 1.756-1.234.218-.606.218-1.126.152-1.234-.065-.108-.236-.173-.535-.32z" />
            <path d="M12.001 2C6.486 2 2 6.486 2 12c0 1.872.51 3.625 1.395 5.13L2 22l4.97-1.357A9.954 9.954 0 0012 22c5.514 0 10-4.486 10-10S17.515 2 12.001 2zm0 18.118a8.106 8.106 0 01-4.13-1.13l-.296-.176-3.087.843.825-3.013-.193-.31A8.107 8.107 0 013.882 12c0-4.477 3.642-8.118 8.119-8.118 4.476 0 8.118 3.641 8.118 8.118 0 4.477-3.642 8.118-8.118 8.118z" />
          </svg>
          Pedir
        </a>
      </div>
    </header>
  );
}
