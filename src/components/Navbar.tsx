"use client"

import Image from "next/image"
import Link from "next/link"

export default function Navbar() {
  const navLinks = [
    { name: "Mac", link: "/mac" },
    { name: "iPhone", link: "/iphone" },
    { name: "iPad", link: "/ipad" },
    { name: "Watch", link: "/watch" },
    { name: "AirPods", link: "/airpods" },
    { name: "Accessories", link: "/accessories" },
    { name: "Smart Tech", link: "/smart-tech" },
    { name: "Cellular", link: "/cellular" },
    { name: "Trade In", link: "/trade-in" },
    { name: "On Promo", link: "/promo" },
    { name: "Services", link: "/services" },
  ]

  return (
<header className="fixed top-0 left-0 w-full z-50 
  bg-black/70 backdrop-blur-xl 
  border-b border-white/10 
  text-white transition-all duration-300">      <div className="max-w-[1800px] mx-auto flex items-center justify-between px-6 h-[60px]">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/product.png"
            width={90}
            height={50}
            alt="logo"
          />
        </Link>

        {/* Center Nav */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
          {navLinks.map((item, index) => (
            <Link
  key={index}
  href={item.link}
  className="relative text-sm font-medium text-white/90 transition-colors duration-300 hover:text-white group"
>
  {item.name}

  {/* Animated underline */}
  <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-white transition-all duration-300 group-hover:w-full" />
</Link>
          ))}
        </nav>

        {/* Right Icons */}
        <div className="flex items-center gap-5">
          <Image
            src="/items/search-icon.png"
            width={18}
            height={18}
            alt="search"
            className="cursor-pointer hover:opacity-70 transition"
          />
          <Image
            src="/items/user-icon.png"
            width={18}
            height={18}
            alt="user"
            className="cursor-pointer hover:opacity-70 transition"
          />
          <Image
            src="/items/cart.png"
            width={33}
            height={33}
            alt="cart"
            className="cursor-pointer hover:opacity-70 transition"
          />
        </div>
      </div>
    </header>
  )
}