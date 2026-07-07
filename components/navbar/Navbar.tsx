"use client";
import { Bell, Menu } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "../ui/button";
import { ModeToggle } from "./ModeToggle";
import { ProfileIcon } from "./Profile";
import SearchBar from "./SearchBar";
import SideBar from "./SideBar";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();
  const handleMenuClick = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isLogined: boolean = true;

  return (
    <>
      <div className="flex items-center md:w-[90%] md:mx-auto px-3 py-1 justify-between  md:border-none md:p-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex flex-row gap-2">
          <Menu
            className="h-6 w-6  dark:text-gray-400 cursor-pointer"
            onClick={handleMenuClick}
          />
          <Link href="/" className="font-semibold text-xl ">
            Admino
          </Link>
        </div>

        <SearchBar />

        <div className="flex items-center justify-end p-2 gap-3 cursor-pointer">
          <div className="border relative border-gray-200 dark:border-gray-800  p-1.5  rounded-full">
            <Bell className="h-5 w-5 text-gray-500 dark:text-gray-400 active:fill-blue-500" />
            <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
              2
            </span>
          </div>
          <ModeToggle />
          <div>
            {isLogined ? (
              <ProfileIcon />
            ) : (
              <Button
                onClick={() => router.push("/login")}
                variant="my"
                className="bg-blue-500 active:scale-110 cursor-pointer transition-all duration-100 ease-linear"
              >
                Login
              </Button>
            )}
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <SideBar onClose={() => setIsMenuOpen(false)} isMenuOpen={isMenuOpen} />
      )}
    </>
  );
}

export default Navbar;
