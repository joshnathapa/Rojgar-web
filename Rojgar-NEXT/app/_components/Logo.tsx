import Link from "next/link";
import Image from "next/image";
import logo from "../assets/logoo.png";

export default function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2" aria-label="Rojgar home">
      <Image src={logo} alt="Rojgar" width={40} height={40} className="object-contain" />
      <span className="text-lg font-bold tracking-tight text-ink">Rojgar</span>
    </Link>
  );
}
