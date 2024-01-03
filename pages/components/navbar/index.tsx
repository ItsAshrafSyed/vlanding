import {
  Button,
  Flex,
  Box,
  Image,
  Icon,
  useColorModeValue,
  createIcon,
  useBreakpointValue,
} from "@chakra-ui/react";
import { useRouter } from "next/router";
import { useState } from "react";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const isWideScreen = useBreakpointValue({ base: false, lg: true });

  return (
    <Flex
      width="100%"
      h="80px"
      justifyContent="space-between"
      alignItems="center"
      px={"24px"}
      position={"fixed"}
      blur={"100"}
      backgroundColor={"rgba(3, 3, 3, 0.88)"}
    >
      <Flex
        variant="none"
        as={Button}
        direction="row"
        onClick={() => {
          router.push("/");
        }}
      >
        <Image
          src="/images/Vtopia_Logo.svg"
          width={"115px"}
          height={"24px"}
          alt="Vtopian Logo"
        />
      </Flex>
      {isWideScreen ? (
       
          <Flex gap={2} color={"#c4c4c4"}>
            <Button
              variant="none"
              fontWeight="medium"
              fontSize={"14px"}
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Product
            </Button>
            <Button
              variant="none"
              fontWeight="medium"
              fontSize={"14px"}
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Reward
            </Button>
            <Button
              variant="none"
              fontWeight="medium"
              fontSize={"14px"}
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Eratainment
            </Button>
            <Button
              variant="none"
              fontWeight="medium"
              fontSize={"14px"}
              style={{ fontFamily: "Inter, sans-serif" }}
              onClick={() => {
                window.open("https://aephia.vtopia.io/", "_blank");
              }}
            >
              Launchpad
            </Button>
            <Button
              variant="none"
              fontWeight="medium"
              fontSize={"14px"}
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              About
            </Button>
          </Flex>
             ) : (
             <Box></Box>
            )}
              {isWideScreen ? (
    
          <Flex>
            <Button
              style={{
                backgroundImage:
                  "radial-gradient(circle farthest-corner at 50% 100%,rgba(25, 25, 27, 0.7) 1%, #000000)",
                border: "1px solid rgba(169, 169, 169, 0.32)",
                borderRadius: "8px",
                fontFamily: "Inter, sans-serif",
              }}
              // _groupHover={{backgroundImage:"radial-gradient(circle farthest-corner at 50% 100%,rgba(0, 55, 159, 0.28) 8%, #000000)"}}
              gap={"3px"}
              fontSize={"14px"}
              fontWeight={"medium"}
              textColor={"white"}
              _hover={{
                backgroundImage:
                  "radial-gradient(circle farthest-corner at 50% 100%, rgba(245, 245, 247, .28) 8%, #010101)",
              }}
              onClick={() => {
                window.open("https://vtopia.stakooor.app/", "_blank");
              }}
            >
              Staking Live
              <Image bg={"transparent"} src={"/images/Arrow.svg"} w={"17px"} />
            </Button>
          </Flex>
   ) : (
    <Image
    src="/images/menu.svg"
    alt="Hamburger Icon"
    onClick={() => setIsOpen(!isOpen)}
    cursor="pointer"
  />
  )}
    </Flex>
  ); 
};

export default Navbar;
