import React from "react";
import {
  Box,
  Center,
  Container,
  Icon,
  createIcon,
  Image,
  Heading,
  Stack,
  Text,
  Tag,
  Flex,
} from "@chakra-ui/react";

const Cards: React.FC = () => {
  return (
    <div className="w-full flex justify-center items-center gap-[24px]">
      <div className="flex sm:flex-row flex-col gap-[24px] px-[24px]">
        <div className=" px-7 flex flex-col py-7 border-[1px] border-solid border-[#A9A9A9] border-opacity-[0.32] rounded-[16px] max-w-[880px] gap-[24px] justify-center items-center bg-[url('/images/Footer-bg.svg')] bg-[1000px]">
          <Image
            bg={"transparent"}
            src="/images/SeraAI.svg"
            alt="SeraAi Logo"
            width={"36px"}
            height={"44px"}
          />
          <div className="flex flex-col justify-center items-center gap-[1px] bg-transparent">
            <h1 className="font-inter font-500 text-white lg:text-[24px] text-[16px] bg-transparent">
              Sera AI
            </h1>
            <Text
              style={{ fontFamily: "Inter, sans-serif" }}
              className="flex flex-col justify-center items-center text-[#86868b] font-500 text-[12px] lg:text-[14px]  bg-transparent"
            >
              <p className="bg-transparent">
                Introducing our AI companion Sera in the NFT{" "}
              </p>{" "}
              <p className="bg-transparent">
                marketverse—a trusted friend powered by artificial{" "}
              </p>
              <p className="bg-transparent">
                intelligence. Seamlessly assisting traders and collectors,
              </p>
              <p className="bg-transparent">
                {" "}
                making every NFT journey feel like a conversation with a{" "}
              </p>
              <p className="bg-transparent">
                knowledgeable ally for a seamless and intelligent{" "}
              </p>
              <p className="bg-transparent">marketverse experience.</p>
            </Text>
          </div>
        </div>

        <div className=" px-7 flex flex-col py-7 border-[1px] border-solid border-[#A9A9A9] border-opacity-[0.32] rounded-[16px] max-w-[880px] gap-[24px] justify-center items-center bg-[url('/images/Footer-bg.svg')] bg-[1000px]">
          <Image
            src="/images/NFT.svg"
            alt="logo"
            width={"36px"}
            height={"36px"}
            background={"transparent"}
          />
          <div className="flex flex-col justify-center items-center gap-[1px] bg-transparent">
            <h1 className="font-inter font-500 text-white lg:text-[24px] text-[16px] bg-transparent">
              O NFTS
            </h1>
            <Text
              style={{ fontFamily: "Inter, sans-serif" }}
              className="flex flex-col justify-center items-center text-[#86868b] font-500 text-[12px] lg:text-[14px]  bg-transparent"
            >
              <p className="bg-transparent">
                Unlock the limitless potential of NFTs with our
              </p>{" "}
              <p className="bg-transparent">
                Omnichain NFT Protocol, enabling frictionless trading 
              </p>
              <p className="bg-transparent">
                and seamless interoperability across  multiple blockchain 
              </p>
              <p className="bg-transparent">
                {" "}
               networks, expanding access  and liquidity for collectors 
              </p>
              <p className="bg-transparent">
               and traders worldwide, empowering users with
              </p>
              <p className="bg-transparent">
           unparalleled flexibility and accessibility.
              </p>
            </Text>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cards;
