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
//   import { Stars } from "./stars";
import { url } from "inspector";
import Cards from "./Cards";

//   import { wallet } from "./wallet";
//   import { Widget } from "./Widget";
//   import { Dashboard_bg } from "./Dashboard_bg";

const Features: React.FC = () => {
  return (
    <Box>
      <Box alignItems={"center"} as="section" mt={"60px"}>
        <Box
          display={"flex"}
          w={"100%"}
          justifyContent={"center"}
          alignItems={"center"}
        >
          <Gradient />
        </Box>
        <Stack align={"center"} gap={""}>
          <Heading
            fontSize={"60px"}
            color={"#f5f5f7"}
            fontWeight={500}
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Salient Features{" "}
          </Heading>
          <Box
            mt={"13px"}
            display={"flex"}
            flexDirection={"column"}
            lineHeight={"-1"}
            alignItems={"center"}
            justifyItems={"center"}
          >
            <Text
              fontSize={"18px"}
              color={"#86868b"}
              fontWeight={500}
              style={{ fontFamily: "Inter, sans-serif" }}
              alignItems={"center"}
            >
              Unveil a world of innovation with Artificial Intelligence,
            </Text>
            <Text
              fontSize={"18px"}
              color={"#86868b"}
              fontWeight={500}
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {" "}
              blending Omnichain NFT Protocol and Standard to
            </Text>
            <Text
              fontSize={"18px"}
              color={"#86868b"}
              fontWeight={500}
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              redefine your experience.
            </Text>
          </Box>
        </Stack>
        <Box mt={"80px"}>
          <Cards />
        </Box>
      </Box>
    </Box>
  );
};

export default Features;
