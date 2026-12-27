import Image from "next/image";

const pieces = [
  "/assets/landing/6cf46be4c459d1b1.svg",
  "/assets/landing/1f1d15b314c1b4f3.svg",
  "/assets/landing/ab1d86fdbe1c344f.svg",
  "/assets/landing/24307c0b1682fc38.svg",
  "/assets/landing/68f088d04e3f82a9.svg",
  "/assets/landing/49cec31a09bf2d0f.svg",
  "/assets/landing/861c2e76f93fd286.svg",
  "/assets/landing/2c539ce0757a3caf.svg",
  "/assets/landing/c17842781718ab52.svg",
  "/assets/landing/0ef4867c4cdfe65b.svg",
  "/assets/landing/d4377f31afdbd149.svg",
  "/assets/landing/fe0cfd3c03830d76.svg"
];

export function AboutPattern() {
  return (
    <div aria-hidden="true" className="mx-auto grid w-full grid-cols-6 gap-x-2 gap-y-2 px-[2.083333%] py-2">
      {pieces.map((src) => <Image key={src} src={src} alt="" width={185} height={20} className="h-auto w-full" />)}
    </div>
  );
}
