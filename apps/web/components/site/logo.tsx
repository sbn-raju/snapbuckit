import Image from "next/image";

export function Logo() {
  return (
    <span className="flex items-center gap-2 text-[17px] font-semibold tracking-[-0.02em]">
      <Image
        src="/snapbuckit-logo.png"
        alt=""
        width={29}
        height={32}
        className="h-8 w-auto"
      />
      Snapbuckit
    </span>
  );
}
