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
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuClick = () => {
    setMenuOpen(!menuOpen);
  };
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="">
      <nav className="w-full fixed shadow md:flex md:items-center md:justify-between">
        <div className="h-full p-5 w-full flex justify-between items-center border-b-[1px] border-zinc-900">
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
          <Flex
            gap={2}
            color={"#c4c4c4"}
            display={{ base: "none", lg: "flex" }}
          >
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
          <span className="text-3xl cursor-pointer mx-2 lg:hidden block">
            <Image
              src="/images/menu.svg"
              // name={menuOpen ? "close" : "menu"}
              onClick={handleMenuClick}
            />
          </span>
          <ul
            className={`lg:flex lg:items-center z-[-9] lg:z-auto lg:static absolute bg-transparent w-full left-0 lg:w-auto md:py-0 lg:pl-0 md:opacity-100 ${
              menuOpen ? "top-[80px] opacity-100" : "top-[-400px] opacity-0"
            } transition-all ease-in duration-500`}
          >
            <li className="mx-4 p-[24px] md:my-0  bg-[#121212] lg:hidden ">
              <a
                href="#"
                className="p-[20px] text-[#c4c4c4] text-[16px] font-500 duration-400"
              >
                Home
              </a>
            </li>
            <li className="mx-4  p-[24px] bg-[#121212] lg:hidden ">
              <a
                href="#"
                className="p-[20px] text-[#c4c4c4] text-[16px]  duration-400"
              >
                Eratainment
              </a>
            </li>
            <li className="mx-4  p-[24px] bg-[#121212] lg:hidden ">
              <a
                href="#"
                onClick={() => {
                  window.open("https://aephia.vtopia.io/", "_blank");
                }}
                className="p-[20px] text-[#c4c4c4] text-[16px] duration-400"
              >
                Launchpad
              </a>
            </li>
            <li className="mx-4  p-[24px] bg-[#121212] lg:hidden ">
              <a
                href="#"
                onClick={() => {
                  window.open("https://vtopia.stakooor.app/", "_blank");
                }}
                className="w-full p-[20px] text-[#f5f5f7] text-[14px] font-inter hover:text-[#c4c4c4] duration-400"
              >
                Staking Live
              </a>
            </li>
            <Button
              style={{
                backgroundImage: isHovered ?  "radial-gradient(circle farthest-corner at 50% 100%, rgba(0, 80, 55, .99) 8%, #000000)" : "radial-gradient(circle farthest-corner at 50% 100%,rgba(25, 25, 27, 0.7) 1%, #000000)",
                border: "1px solid rgba(169, 169, 169, 0.32)",
                borderRadius: "8px",
                fontFamily: "Inter, sans-serif",
              }}
              gap={"3px"}
              display={{ base: "none", lg: "flex" }}
              fontSize={"14px"}
              fontWeight={"600"}
              textColor={"white"}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onClick={() => {
                window.open("https://vtopia.stakooor.app/", "_blank");
              }}
            >
              Staking Live
              <Image bg={"transparent"} src={"/images/Arrow.svg"} w={"17px"} />
            </Button>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
