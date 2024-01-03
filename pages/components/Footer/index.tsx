import Link from "next/link";
// import Logo from "../icons/Logo";
import { Image } from "@chakra-ui/react";

const Footer: React.FC = () => {
  return (
    <div>
      <footer className="flex justify-center pt-2 pb-20 bg-[url('/images/Footer-bg.svg')] mt-[100px]">
        <div className="max-w-[1200px] w-full flex justify-between gap-x-[200px] mt-[100px] bg-transparent">
          <div className="flex flex-col gap-[80px] bg-transparent">
            <div id="about" className="max-w-[340px] w-full bg-transparent">
              <Image  
                src={"/images/Vtopia_Logo.svg"}
                alt="Vtopia logo"
                w={"120px"}
                bg={"transparent"}
              />
              <p className="mt-5 leading-149%] text-[#86868b] text-[14px] font-500 fonr-inter bg-transparent">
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
            <div className="text-[#86868b] text-[10px] font-500 font-inter bg-transparent">
              <p className="bg-transparent ">
                Copyright © VTopia 2023 ・ All Rights Reserved
              </p>
            </div>
          </div>
          <div id="links" className="flex flex-row gap-[100px] bg-transparent">
            <div className="gap-[12px] flex flex-col bg-transparent">
              <p className="bg-transparent text-[#86868b] fonr-500 text-[14px]">
                PLATFORM
              </p>
              <Link
                href="/"
                className="text-[#c4c4c4] text-[14px] font-inter font-500"
              >
                Trade
              </Link>
              <Link
                href="/"
                className="text-[#c4c4c4] text-[14px] font-inter font-500"
              >
                Contact
              </Link>{" "}
              <Link
                href="/"
                className="text-[#c4c4c4] text-[14px] font-inter font-500"
              >
                Documentation
              </Link>
            </div>
            <div className="gap-[12px] flex flex-col bg-transparent">
              <p className="bg-transparent text-[#86868b] fonr-500 text-[14px]">
                PRIVACY
              </p>
              <Link
                href="/"
                className="text-[#c4c4c4] text-[14px] font-inter font-500"
              >
                Terms of use
              </Link>
              <Link
                href="/"
                className="text-[#c4c4c4] text-[14px] font-inter font-500"
              >
                Privacy Policy
              </Link>{" "}
              <Link
                href="/"
                className="text-[#c4c4c4] text-[14px] font-inter font-500"
              >
                Legal Notice
              </Link>
            </div>
            <div className="gap-[12px] flex flex-col bg-transparent">
              <p className="bg-transparent text-[#86868b] fonr-500 text-[14px]">
                VTOPIA
              </p>
              <Link
                href="/"
                className="text-[#c4c4c4] text-[14px] font-inter font-500"
              >
                Careers
              </Link>
              <Link
                href="/"
                className="text-[#c4c4c4] text-[14px] font-inter font-500"
              >
                About us
              </Link>{" "}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
