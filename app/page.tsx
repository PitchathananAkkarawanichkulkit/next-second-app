import NavBarMain from "@/components/NavBarMain";
import Image from "next/image";
import aa from "@/assets/images/aa.png";
import { Itim }  from "next/font/google";

const itimFont = Itim({ 
  subsets: ["latin"],
  weight: ["400"],
 });

export default function Page() {
  return (
    <div>
      <NavBarMain />

      <h1 className="text-3xl font-bold underline">
        welcome Home Page: หน้าหลักของเว็บไซต์นี้
      </h1>

      <Image
        className="mx-auto mt-4"
        src={aa}
        alt="aa"
        width={100}
        height={100}
      />

    <span className={`${itimFont.className}`}>
      มหาวิทยาลัยเอเชียอาคเนย์
      </span>
    </div>
  );
}
