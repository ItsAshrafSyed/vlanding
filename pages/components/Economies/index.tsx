import { ReactNode } from "react";
import {
  Box,
  Flex,
  Heading,
  Text,
  Stack,
  Container,
  useColorModeValue,
  Image,
  Center,
  Tag,
} from "@chakra-ui/react";

export default function Economies() {
  return (
    <Box w={"full"} bg={useColorModeValue("gray.100", "gray.700")}>
      <Container
        align={"center"}
        maxW={"full"}
        py={16}
        as={Stack}
        spacing={12}
        mt={"50px"}
      >
        <Stack spacing={0} align={"center"}>
          <Heading
            fontSize={{ base: "14px", lg: "18px" }}
            color={"#86868b"}
            fontWeight={500}
          >
            Upcoming NFT Economies
          </Heading>
          <Flex gap={"80px"} mt={5}>
            <Image
              src={"/images/ETH.svg"}
              w={{ base: "120px", lg: "140px" }}
              h={"40px"}
            />
            <Image
              src={"/images/BTC.svg"}
              w={{ base: "100px", lg: "120px" }}
              h={"40px"}
            />
          </Flex>
        </Stack>
        <Stack spacing={0} align={"center"} mt={"50px"}>
          <Heading
            fontSize={{ base: "36px", lg: "60px" }}
            color={"#f5f5f7"}
            fontWeight={500}
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Available Today
          </Heading>
          <Text
            fontSize={{ base: "14px", lg: "18px" }}
            color={"#86868b"}
            fontWeight={500}
            style={{ fontFamily: "Inter, sans-serif" }}
            mt={"18px"}
          >
            Discover, trade, analyze using our suite of{" "}
          </Text>
          <Text
            fontSize={{ base: "14px", lg: "18px" }}
            color={"#86868b"}
            fontWeight={500}
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            {" "}
            products.
          </Text>
        </Stack>

        <Box
          maxW={"85%"}
          mx={"2%"}
          h={"auto"}
          display={"flex"}
          flexDirection={{ base:"column", sm: "column", md: "row" }}
          gap={6}
          mt={3}
        >
          <Box
            w="full"
            h={"auto"}
            p="6"
            borderRadius={"12px"}
            border={"1px solid rgba(169, 169, 169, 0.16)"}
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 100%,rgba(245, 245, 247, .12), #010101 65%)",
            }}
          >
            <Image
              w={"full"}
              h={{ base: "160px", lg: "200px" }}
              src={"/images/Trading.svg"}
              alt="Svartifoss Waterfall"
              borderRadius="xl"
              objectFit="cover"
              mx="auto"
              mb={5}
              mt={"-20px"}
            />

            <Tag
              border={"1px solid #00ff9f"}
              backgroundColor={"rgba(0, 255, 159, .16)"}
              borderRadius={"99px"}
              padding={"6px 10px"}
              fontSize={"12px"}
              color={"#00ff9f"}
            >
              Trade
            </Tag>
            {/* ))} */}
            <Flex
              my="4"
              alignItems={"center"}
              gap={1}
              background={"transparent"}
            >
              <Heading
                size="lg"
                flex={"row"}
                fontSize={{ base:"20px", sm: "16px", lg: "20px" }}
                color={"#f5f5f7"}
                background={"transparent"}
              >
                Trading Console
              </Heading>
              <Heading
                fontSize={"12px"}
                color={"#86868b"}
                background={"transparent"}
              >
                {" "}
                (Coming Soon)
              </Heading>
            </Flex>
            <Text
              color={"#86868b"}
              background={"transparent"}
              fontSize={{ base:"14px", sm: "12px", lg: "14px" }}
            >
              Use our modular and blazing fast terminal to trade NFTs across all
              public and private marketplaces.
            </Text>
          </Box>
          <Box
            w="full"
            h={"auto"}
            p="6"
            borderRadius={"12px"}
            border={"1px solid rgba(169, 169, 169, 0.16)"}
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 100%,rgba(245, 245, 247, .12), #010101 65%)",
            }}
          >
            <Image
              w={"auto"}
              h={{ base: "160px", lg: "200px" }}
              src={"/images/Upcoming Drops New.svg"}
              alt="Upcoming Drops"
              borderRadius="xl"
              objectFit="cover"
              mx="auto"
              mb={5}
              mt={"-20px"}
            />

            <Tag
              border={"1px solid #005efe"}
              backgroundColor={"rgba(0, 94, 254, .16)"}
              borderRadius={"99px"}
              padding={"6px 10px"}
              fontSize={"12px"}
              color={"#005efe"}
            >
              Discover
            </Tag>
            <Flex
              my="4"
              alignItems={"center"}
              gap={1}
              background={"transparent"}
            >
              <Heading
                size="lg"
                flex={"row"}
                fontSize={{ base:"20px", sm: "16px", lg: "20px" }}
                color={"#f5f5f7"}
                background={"transparent"}
              >
                Upcoming Drops
              </Heading>
            </Flex>
            <Text
              color={"#86868b"}
              background={"transparent"}
              fontSize={{ base:"14px", sm: "12px", lg: "14px" }}
            >
              Discover and set reminders for upcoming drops across ETH, Solana,
              Ordinals, BRC-20s.
            </Text>
          </Box>
          <Box
            w="full"
            h={"auto"}
            p="6"
            borderRadius={"12px"}
            border={"1px solid rgba(169, 169, 169, 0.16)"}
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 100%,rgba(245, 245, 247, .12), #010101 65%)",
            }}
          >
            <Image
              w={"full"}
              h={{ base: "160px", lg: "200px" }}
              alignItems={"center"}
              src={"/images/Era New.svg"}
              alt="Eratainment Image"
              borderRadius="xl"
              objectFit="cover"
              mx="auto"
              mb={5}
              mt={"-20px"}
            />

            <Tag
              border={"1px solid #6100ff"}
              backgroundColor={"rgba(97, 0, 255, 0.16)"}
              borderRadius={"99px"}
              padding={"6px 10px"}
              fontSize={"12px"}
              color={"#6100ff"}
            >
              Play
            </Tag>
            <Flex
              my="4"
              alignItems={"center"}
              gap={1}
              background={"transparent"}
            >
              <Heading
                size="lg"
                flex={"row"}
                fontSize={{ base:"20px", sm: "16px", lg: "20px" }}
                color={"#f5f5f7"}
                background={"transparent"}
              >
                Eratainment
              </Heading>
            </Flex>
            <Text
              color={"#86868b"}
              background={"transparent"}
              fontSize={{ base:"14px", sm: "12px", lg: "14px" }}
            >
              Step into a World of Exhilarating Casino Thrills, Where Every Game
              is a New Adventure Awaiting with Rev-Share back to the hodlers.
            </Text>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
