import {
  Box,
  Heading,
  Container,
  Text,
  Button,
  Stack,
  Icon,
  Image,
  useColorModeValue,
  createIcon,
  Flex,
  border,
} from "@chakra-ui/react";
import { useState } from 'react';
import Navbar from "../navbar";
import { relative } from "path";

const Hero: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <Container maxW={"3xl"}>
      <Stack
        as={Box}
        textAlign={"center"}
        alignItems={"center"}
        spacing={{ base: 8, md: 5 }}
        pt={{ base: 20, md: "96px" }}
      >
        <Box
          className="h-[30px] flex gap-x-1 items-center sm:text-[14px] text-[12px] text-[#86868b]"
          border={"1px solid rgba(169,169,169,.24)"}
          paddingY={"4px"}
          paddingX={"12px"}
          borderRadius={"99px"}
          style={{ 
            backgroundImage:
              "radial-gradient(circle farthest-corner at 50% 100%,rgba(245, 245, 247, .16), #010101)",
            backdropFilter: "blur(8px)",
            fontFamily: "Inter, sans-serif",
          }}
        >
          <Image src={"/images/Thunder.svg"} w={"12px"} />
          New: Our Eratainment just landed
        </Box>
        <Heading
          maxW={"760px"}
          fontWeight={500}
          fontStyle={"Inter"}
          fontSize={{ base: "36px", sm: "48px", lg: "72px" }}
          alignItems={"center"}
          lineHeight={"120%"}
          color={"#f5f5f7"}
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Abridging the NFT <br /> Disconnect
        </Heading>
        <Text
          fontSize={{ base:"16px", sm: "14px", lg: "18px" }}
          color={"#86868b"}
          style={{ fontFamily: "Inter, sans-serif" }}
          textAlign={"center"}
          maxW={{sm:"65%",lg:"85%"}}
          mx={"16px"}
        >
          Navigate the realms of digital assets with unparalleled speed at our{" "}
          modular NFT Marketplace and Aggregator - your express gateway to{" "}
          diverse NFT economies.
        </Text>
        <Button
          onClick={() => {
            window.open("https://www.tensor.trade/trade/vtopian", "_blank");
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{
            fontFamily: "Inter, sans-serif",
            backgroundImage:
              "linear-gradient(to top, #000000,  #00ff9f, var(#00ff9f))",
            background: "#0C1F18",
            boxShadow: "0px 0px 32px rgba(0, 255, 159, 0.16",
            border: isHovered ? "1px solid rgba(0, 255, 159, 0.32)" : "1px solid rgba(0, 255, 159, 0.16)",
          }}
          mt={"10px"}
          flex={"row"}
          gap={"8px"}
          py={"22px"}
          px={"20px"}
          alignItems={"center"}
          borderRadius={"12px"}
          // border={"1px solid rgba(0, 255, 159, 0.16)"}
        >
          <Image bg={"transparent"} w={"24px"} src={"/images/Vtopia Logo Button.svg"} />
          <div className="bg-transparent text-[14px] font-medium-500 text-white fotn-inter">
            {" "}
            Be a Vtopian
          </div>
        </Button>
      </Stack>
    </Container>
  );
};

export default Hero;
