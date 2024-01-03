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
import Gradient from "./Gradient_bg";
import Stars from "./stars";
import { url } from "inspector";

const Console: React.FC = () => { 
  return (
    <Box
      w={"100%"}
      display={"flex"}
      flexDirection={"column"}
      gap={"32px"}
      alignItems={"center"}
      justifyContent={"center"}
    >
      <Box alignItems={"center"} as="section" mt={"60px"}>
        <Box
          display={"flex"}
          w={"100%"}
          justifyContent={"center"}
          alignItems={"center"}
        >
          <Gradient />
        </Box>
        <Stack align={"center"}>
          <Box
            className="h-[30px] flex gap-x-1 items-center text-[15px] text-[#86868b]"
            border={"1px solid rgba(169,169,169,.24)"}
            paddingY={"4px"}
            paddingX={"12px"}
            alignItems={"center"}
            borderRadius={"99px"}
            style={{
              backgroundImage:
                "radial-gradient(circle farthest-corner at 50% 100%,rgba(245, 245, 247, .16), #010101)",
              backdropFilter: "blur(8px)",
              fontFamily: "Inter, sans-serif",
            }}
          >
            <Stars width={"12px"} />
            Introducing
          </Box>
          <Heading
            fontSize={"60px"}
            color={"#f5f5f7"}
            fontWeight={500}
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            The Console
          </Heading>
          <Box
            display={"flex"}
            mt={"5px"}
            flexDirection={"column"}
            gap={"1px"}
            justifyContent={"center"}
            alignItems={"center"}
          >
            {" "}
            <Text
              fontSize={"18px"}
              color={"#86868b"}
              fontWeight={500}
              style={{ fontFamily: "Inter, sans-serif" }}
              alignItems={"center"}
            >
              Everything you need to discover, trade, analyze NFT
            </Text>
            <Text
              fontSize={"18px"}
              color={"#86868b"}
              fontWeight={500}
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {" "}
              and manage your portfolio..
            </Text>
          </Box>
        </Stack>
      </Box>
      <Center mx={"50px"} display={"flex"} flexDirection={"column"} gap={"16px"}>
        <Box
          display={"flex"}
          justifyContent={"center"}
          flexDirection={{ base: "column", sm: "column", lg: "row" }}
          w={{sm:"83.5%", lg:"100%"}}
          h={"auto"}
          gap={6}
          mt={"20px"}
        >
          <div className="w-[full] lg:w-[50%] h-[auto] flex flex-col sm:flex-row gap-6 ">
            <div
              className=" h-auto px-3 flex flex-col pb-6 border-[1px] border-solid border-[#A9A9A9] border-opacity-[0.32] rounded-[16px] max-w-[880px] gap-[12px] justify-center items-center"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 100%,rgba(245, 245, 247, .12), #010101 65%)",
              }}
            >
              <Image
                bg={"transparent"}
                src="/images/Wallet.svg"
                alt="SeraAi"
                width={"full"}
                height={"160px"}
              />
              <div className="flex flex-col  gap-[1px] bg-transparent">
                <h1 className="font-inter font-500 text-white base:text-[20px] sm:text-[16px] lg:text-[20px] bg-transparent">
                  Wallet Management
                </h1>
                <Text
                  style={{ fontFamily: "Inter, sans-serif" }}
                  className="flex flex-col text-[#86868b] font-500 text-[14px] bg-transparent"
                >
                  <p className="w-[100%] bg-transparent">
                    Follow wallets, check your ROI, list across multiple
                    marketplaces.
                  </p>
                  {/* <p className="bg-transparent"></p> */}
                </Text>
              </div>
            </div>
            <div
              className=" h-auto px-3 flex flex-col pb-6 border-[1px] border-solid border-[#A9A9A9] border-opacity-[0.32] rounded-[16px] max-w-[880px] gap-[12px]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 100%,rgba(245, 245, 247, .12), #010101 65%)",
              }}
            >
              <Image
                bg={"transparent"}
                src="/images/Widget.svg"
                alt="SeraAi"
                width={"auto"}
                height={"160px"}
              />
              <div className="flex flex-col  gap-[1px] bg-transparent ml-3">
                <h1 className="font-inter font-500 text-white text-[20px] bg-transparent">
                  Custom Layout
                </h1>
                <Text
                  style={{ fontFamily: "Inter, sans-serif" }}
                  className="w-full flex flex-col text-[#86868b] font-500 text-[14px] bg-transparent"
                >
                  <p className="bg-transparent">
                    Choose your dynamic layout as per your trading style.
                  </p>{" "}
                  {/* <p className="bg-transparent"></p> */}
                </Text>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-[50%] h-[280px] lg:h-[auto] px-3 flex flex-col pb-6 border-[1px] relative border-solid border-[#A9A9A9] border-opacity-[0.32] rounded-[16px] max-w-[880px]  bg-[url('/images/ModularFrameworkbg.svg')] bg-cover bg-no-repeat">
            <div className="absolute bottom-5 flex flex-col  gap-[1px] bg-transparent ml-3">
              <h1 className="font-inter font-500 text-[20px] text-white bg-transparent">
                Modular Framework
              </h1>
              <Text
                style={{ fontFamily: "Inter, sans-serif" }}
                className=" w-full flex flex-col text-[#86868b] font-500 text-[14px] bg-transparent"
              >
                <p className="bg-transparent">
                  Create the ultimate trading setup for all trading economics{" "}
                </p>{" "}
                <p className="bg-transparent">
                  using our built-in or 3rd party modules.
                </p>
              </Text>
            </div>
          </div>
        </Box>

        <Box
          display={"flex"}
          flexDirection={{ sm: "column", lg: "row" }}
          w={{sm:"83.5%", lg:"100%"}}
          h={"auto"}
          alignItems={"center"}
          gap={6}
        >
          <div className="sm:w-[100%] lg:w-[50%] h-[100%] min-h-[280px] px-3 flex flex-col pb-6 border-[1px] relative border-solid border-[#A9A9A9] border-opacity-[0.32] rounded-[16px] max-w-[880px] bg-cover bg-no-repeat">
            <Image
              bg={"transparent"}
              src="/images/Mult_FinalBg.svg"
              alt="SeraAi"
              width={"100%"}
              height={"200px"}
            />
            <div className="absolute bottom-5 flex flex-col  gap-[1px] bg-transparent ml-3">
              <h1 className="font-inter font-500 text-[20px] text-white bg-transparent">
                Multi-Marketplace
              </h1>
              <Text
                style={{ fontFamily: "Inter, sans-serif" }}
                className=" w-full flex flex-col text-[#86868b] font-500 text-[14px] bg-transparent"
              >
                <p className="bg-transparent">
                  Supporting all major public and private marketplaces. New
                </p>{" "}
                <p className="bg-transparent">
                  marketplaces added within days across chains.
                </p>
              </Text>
            </div>
          </div>
          <div className="sm:w-[100%] lg:w-[50%] h-[100%] min-h-[280px] px-3 flex flex-col pb-6 border-[1px] relative border-solid border-[#A9A9A9] border-opacity-[0.32] rounded-[16px] max-w-[880px] bg-cover bg-no-repeat">
            <Image
              bg={"transparent"}
              src="/images/SearchSolBg.svg"
              alt="SeraAi"
              width={"100%"}
              height={"200px"}
            />
            <div className="absolute bottom-5 flex flex-col  gap-[1px] bg-transparent ml-3">
              <h1 className="font-inter font-500 text-[20px] text-white bg-transparent">
              Real-time Indexing, Rarity and Reveal
              </h1>
              <Text
                style={{ fontFamily: "Inter, sans-serif" }}
                className=" w-full flex flex-col text-[#86868b] font-500 text-[14px] bg-transparent"
              >
                <p className="bg-transparent">
                Follow wallets, check your ROI, list across multiple 
                </p>{" "}
                <p className="bg-transparent">
                marketplaces.
                </p>
              </Text>
            </div>
          </div>
        </Box>
        <Box
          display={"flex"}
          justifyContent={"center"}
          flexDirection={{ base: "column", sm: "column", lg: "row" }}
          w={{sm:"83.5%", lg:"100%"}}
          h={"auto"}
          gap={6}
        >
           <div className="w-full lg:w-[50%] h-[280px] lg:h-[auto] px-3 flex flex-col pb-6 border-[1px] relative border-solid border-[#A9A9A9] border-opacity-[0.32] rounded-[16px] max-w-[880px]  bg-[url('/images/HistoricalDataBg.png')] bg-cover bg-no-repeat">
            <div className="absolute bottom-5 flex flex-col  gap-[1px] bg-transparent ml-3">
              <h1 className="font-inter font-500 text-[20px] text-white bg-transparent">
              Full Historical Data
              </h1>
              <Text
                style={{ fontFamily: "Inter, sans-serif" }}
                className=" w-full flex flex-col text-[#86868b] font-500 text-[14px] bg-transparent"
              >
                <p className="bg-transparent">
                Get access to full historical datapoints for all collections 
                </p>{" "}
                <p className="bg-transparent">
                down to 5 minute floor prices.
                </p>
              </Text>
            </div>
          </div>
          <div className="w-[full] lg:w-[50%] h-[auto] flex flex-col sm:flex-row gap-6 ">
            <div
              className=" h-auto px-3 flex flex-col pb-6 border-[1px] border-solid border-[#A9A9A9] border-opacity-[0.32] rounded-[16px] max-w-[880px] gap-[12px] justify-center items-center"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 100%,rgba(245, 245, 247, .12), #010101 65%)",
              }}
            >
              <Image
                bg={"transparent"}
                src="/images/WEb Notification.svg"
                alt="SeraAi"
                width={"full"}
                height={"160px"}
              />
              <div className="flex flex-col  gap-[1px] bg-transparent">
                <h1 className="font-inter font-500 text-white base:text-[20px] sm:text-[16px] lg:text-[20px] bg-transparent">
                  Wallet Management
                </h1>
                <Text
                  style={{ fontFamily: "Inter, sans-serif" }}
                  className="flex flex-col text-[#86868b] font-500 text-[14px] bg-transparent"
                >
                  <p className="w-[100%] bg-transparent">
                    Follow wallets, check your ROI, list across multiple
                    marketplaces.
                  </p>
                  {/* <p className="bg-transparent"></p> */}
                </Text>
              </div>
            </div>
            <div
              className=" h-auto px-3 flex flex-col pb-6 border-[1px] border-solid border-[#A9A9A9] border-opacity-[0.32] rounded-[16px] max-w-[880px] gap-[12px]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 100%,rgba(245, 245, 247, .12), #010101 65%)",
              }}
            >
              <Image
                bg={"transparent"}
                src="/images/Upcoming Drops.svg"
                alt="SeraAi"
                width={"auto"}
                height={"160px"}
              />
              <div className="flex flex-col  gap-[1px] bg-transparent ml-3">
                <h1 className="font-inter font-500 text-white text-[20px] bg-transparent">
                  Custom Layout
                </h1>
                <Text
                  style={{ fontFamily: "Inter, sans-serif" }}
                  className="w-full flex flex-col text-[#86868b] font-500 text-[14px] bg-transparent"
                >
                  <p className="bg-transparent">
                    Choose your dynamic layout as per your trading style.
                  </p>{" "}
                  {/* <p className="bg-transparent"></p> */}
                </Text>
              </div>
            </div>
          </div>
         
        </Box>
      </Center>
    </Box>
  );
};

export default Console;
