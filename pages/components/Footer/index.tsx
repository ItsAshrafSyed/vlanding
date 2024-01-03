import Link from "next/link";
// import Logo from "../icons/Logo";
import { Image } from "@chakra-ui/react";

const Footer: React.FC = () => {
  return (
    <div className="w-full bg-transparent">
      <footer className="w-full  justify-center flex pt-2 bg-[url('/images/Footer-bg.svg')] bg-cover bg-center bg-blend-normal bg-no-repeat mt-[100px]">
        <div className="w-[83.5%] bg-transparent mt-[100px] pb-[50px]">
          <div className="w-full flex flex-col sm:flex-row gap-[32px] sm:gap-[10%] justify-between bg-transparent">
            <div id="about" className="max-w-[340px] w-full bg-transparent">
              <Image
                src={"/images/Vtopia_Logo.svg"}
                alt="Vtopia logo"
                w={"120px"}
                bg={"transparent"} 
              />
              <p className="mt-5 leading-149%] text-[#86868b] text-[12px] lg:text-[14px] font-500 fonr-inter bg-transparent">
                Abridging the NFT Disconnect
              </p>
              <div className="flex items-center bg-transparent mt-3">
                <Link
                  href="https://twitter.com/vtopiaio?s=09"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/images/Twitter_Logo.svg"
                    width={23}
                    height={21}
                    alt="twitter"
                  />
                </Link>
              </div>
            </div>
            <div
              id="links"
              className="w-full justify-end flex flex-col sm:flex-row gap-[32px] bg-transparent"
            >
              <div className="w-[40%] gap-[8px] sm:gap-[12px] flex flex-col bg-transparent">
                <p className="bg-transparent text-[#86868b] font-500 text-[14px] sm:text-[12px] lg:text-[14px]">
                  PLATFORM
                </p>
                <Link
                  href="/"
                  className="text-[#c4c4c4]  text-[14px] sm:text-[12px] lg:text-[14px] font-inter font-500"
                >
                  Trade
                </Link>
                <Link
                  href="/"
                  className="text-[#c4c4c4]  text-[14px] sm:text-[12px] lg:text-[14px] font-inter font-500"
                >
                  Contact
                </Link>{" "}
                <Link
                  href="/"
                  className="text-[#c4c4c4]  text-[14px] sm:text-[12px] lg:text-[14px] font-inter font-500"
                >
                  Documentation
                </Link>
              </div>
              <div className="w-[40%] gap-[8px] sm:gap-[12px] flex flex-col bg-transparent">
                <p className="bg-transparent text-[#86868b] fonr-500  text-[14px] sm:text-[12px] lg:text-[14px]">
                  PRIVACY
                </p>
                <Link
                  href="/"
                  className="text-[#c4c4c4]  text-[14px] sm:text-[12px] lg:text-[14px] font-inter font-500"
                >
                  Terms of use
                </Link>
                <Link
                  href="/"
                  className="text-[#c4c4c4]  text-[14px] sm:text-[12px] lg:text-[14px] font-inter font-500"
                >
                  Privacy Policy
                </Link>{" "}
                <Link
                  href="/"
                  className="text-[#c4c4c4]  text-[14px] sm:text-[12px] lg:text-[14px] font-inter font-500"
                >
                  Legal Notice
                </Link>
              </div>
              <div className="w-[20%] gap-[8px] sm:gap-[12px] flex flex-col bg-transparent">
                <p className="bg-transparent text-[#86868b] fonr-500  text-[14px] sm:text-[12px] lg:text-[14px]">
                  VTOPIA
                </p>
                <Link
                  href="/"
                  className="text-[#c4c4c4]  text-[14px] sm:text-[12px] lg:text-[14px] font-inter font-500"
                >
                  Careers
                </Link>
                <Link
                  href="/"
                  className="text-[#c4c4c4]  text-[14px] sm:text-[12px] lg:text-[14px] font-inter font-500"
                >
                  About us
                </Link>{" "}
              </div>
            </div>
          </div>
          <div className="bg-transparent mt-[30px] sm:mt-[70px]">
            <p className="bg-transparent text-[#86868b] text-[10px] lg:text-[12px]">
              Copyright © VTopia 2023 ・ All Rights Reserved
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
