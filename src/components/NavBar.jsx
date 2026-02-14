import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import logo_white from "@/assets/logo_white.png"
import logo from "@/assets/logo.png"

export function NavBar() {
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <NavigationMenu
      className={`w-full max-w-none fixed top-0 left-0 z-50 
  transition-all duration-300 
  ${scrolled ? "bg-white shadow-md h-20" : "bg-transparent h-30"}`}
    >
      <div className="flex items-center justify-between px-8 h-full w-full">

        <img
          src={scrolled ? logo : logo_white}
          alt="logo"
          className={`cursor-pointer transition-all duration-300 
      ${scrolled ? "h-15" : "h-24"}`}
          onClick={() => navigate("/")}
        />

        <NavigationMenuList className="flex items-center gap-8">
          <NavigationMenuItem
            className={`cursor-pointer text-xl font-semibold transition-colors duration-300 
        ${scrolled ? "text-[#ad8b3a]" : "text-white"}`}
          >
            Login / Join
          </NavigationMenuItem>

          <NavigationMenuItem
            className="cursor-pointer text-xl font-semibold"
            onClick={() => navigate("/book-a-stay")}
          >
            <div className="w-40 h-12 bg-[#ad8b3a] flex items-center justify-center text-white rounded-md">
              Book A Stay
            </div>
          </NavigationMenuItem>
        </NavigationMenuList>

      </div>
    </NavigationMenu>

  )
}
