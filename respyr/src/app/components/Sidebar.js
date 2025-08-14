import { LayoutDashboard, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Mulish } from "next/font/google";

const mulish = Mulish({
  subsets: ["latin"],
  weight: ["400", "500", "700"], 
});

export default function Sidebar() {
  return (
    <div className=" sticky top-0 hidden lg:flex flex-col items-center justify-between  w-65 h-screen bg-[#FFFFFF] shadow-[4px_0_10px_rgba(0,0,0,0.25)] ">
      <div className="flex flex-col justify-center items-center gap-[54px] w-full  mt-[25px]">
        <div className="flex  items-center gap-[5.28px]">
          <Image
            src="/assets/icons/logo.png"
            width={87.72}
            height={18}
            alt="logo"
          />
          <p className="bg-[#308BF9] rounded-full font-semibold text-sm px-2 py-[2px] w-fit ">
            CLINIC
          </p>
        </div>

        <nav className="flex flex-col items-center w-full">
          <div className="flex items-center pl-[50px] gap-[13.67px] py-[13px] bg-[#E4F0FF] text-[#308BF9] w-full ">
           

            <Image
              src="/assets/icons/Group (2).svg"
              alt="Group (2)"
              width={20}
              height={20}
            />
            <span className="text-[15px] cursor-pointer font-normal tracking-[-0.04em]">
              Dashboard
            </span>
          </div>

          <div className="flex items-center  pl-[50px] gap-[13.67px] py-[13px]  w-full">
          
            <Image
              src="/assets/icons/Vector (9).svg"
              alt="Vector (9)"
              width={20}
              height={20}
            />
            <span className="text-[15px] cursor-pointer text-[#5B5B5B] font-normal tracking-[-0.04em]">
              Test History
            </span>
          </div>
        </nav>
      </div>
      <div className="mb-10">
        <div className="flex gap-3 px-10 py-5">
          <Image
            src="/assets/icons/Vector (10).svg"
            alt="Vector (10)"
            width={20}
            height={20}
          />
          <p className="font-normal text-[15px] text-[#5B5B5B] tracking-[-0.04em]">
            Export Data
          </p>
        </div>
        <p
          className={`${mulish.className} text-[#A1A1A1] font-normal text-[10px] tracking-[-0.04em]`}
        >
          All rights reserved by Humors tech Pvt. Ltd. 2024
        </p>
      </div>
    </div>
  );
}
