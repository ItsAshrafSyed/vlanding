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
  useBreakpointValue,
} from "@chakra-ui/react";
import Gradient from "./Gradient_bg";
import { url } from "inspector";
import Cards from "./Cards";

const Features: React.FC = () => {
  const headingFontSize = useBreakpointValue({
    base: "30px",
    sm: "36px",
    lg: "60px",
  });
  const contentFontSize = useBreakpointValue({
    base: "16px",
    sm: "14px",
    lg: "18px",
  });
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
        <Stack align={"center"}>
          <Heading
            fontSize={headingFontSize}
            color={"#f5f5f7"}
            fontWeight={500}
            style={{ fontFamily: "Inter, sans-serif" }}
            mx={"16px"}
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
              fontSize={contentFontSize}
              color={"#86868b"}
              fontWeight={500}
              style={{ fontFamily: "Inter, sans-serif" }}
              textAlign={"center"}
              mx={"16px"}
              maxW={{base:"70%",lg:"40%"}}
            >
              Unveil a world of innovation with Artificial Intelligence,
              blending Omnichain NFT Protocol and Standard to redefine your
              experience.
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
