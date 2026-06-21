import NavBarMain from "@/components/NavBarMain";
import Image from "next/image";

export default function Page() {
  return (
    <div>
      <NavBarMain />
      <Image
        className="mx-auto mt-4"
        src="https://www.pexels.com/photo/a-black-background-with-a-colorful-light-pattern-16823210/"
        alt="gardening"
        width={100}
        height={100}
      />
      About Page
    </div>
  );
}
