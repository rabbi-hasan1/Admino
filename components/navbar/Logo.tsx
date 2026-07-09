import Image from "next/image";
export default function Logo() {
  return (
    <div className="flex items-center gap-1.5">
      <Image
        src="/microsoft.png"
        alt="logo"
        width={25}
        height={25}
        className="w-auto h-auto  "
      ></Image>
      <h1 className="text-xl font-bold">Admino</h1>
    </div>
  );
}
