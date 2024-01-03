import {
  Box,
  Button,
  Flex,
  Heading,
  Input,
  useColorMode,
  useColorModeValue,
  Image,
} from "@chakra-ui/react";
import Navbar from "./components/navbar/index";
import Hero from "./components/Hero/index";
import CardComponent from "./components/Dashboard";
import Economies from "./components/Economies";
import Console from "./components/Console";
import Features from "./components/Features";
import Footer from "./components/Footer";

const Home = () => {
  return (
    <Flex
      width={"full"}
      // height="100vh"
      direction={"column"}
      backgroundColor={"black"}
    >
      <Box zIndex={"100"}>
        <Navbar />
      </Box>
      <Box mt={"80px"}>
        <Hero />
      </Box>
      <Box
        w={"100%"}
        display={"flex"}
        justifyContent={"center"}
        alignItems={"center"}
      >
        <CardComponent />
      </Box>
      <Box h={"100%"}>
        <Economies />
      </Box>
      <Console />
      <Features />
      <Footer/>
    </Flex>
  );
};

export default Home;
