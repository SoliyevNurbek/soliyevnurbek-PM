import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container flex min-h-screen flex-col items-center justify-center gap-6 text-center">
      <p className="eyebrow">404</p>
      <h1 className="font-display text-5xl text-ivory">Sahifa topilmadi</h1>
      <p className="max-w-md text-stone">Siz qidirgan sahifa mavjud emas yoki boshqa manzilga ko&apos;chirilgan.</p>
      <Link href="/" className="btn-gold">
        Bosh sahifaga qaytish
      </Link>
    </div>
  );
}
