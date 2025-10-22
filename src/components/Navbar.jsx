import React, { useState, useRef } from 'react'
import { navLinks } from '../../constants'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'

gsap.registerPlugin(ScrollTrigger)

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  // Navbar background animation
  useGSAP(() => {
    const navTween = gsap.timeline({
      scrollTrigger: {
        trigger: 'nav',
        start: 'bottom top',
      },
    })
    navTween.fromTo(
      'nav',
      { backgroundColor: 'transparent' },
      {
        backgroundColor: 'rgba(0,0,0,0.85)',
        backdropFilter: 'blur(10px)',
        duration: 1,
        ease: 'power3.inOut',
      }
    )
  })

  // Slide mobile menu
  useGSAP(() => {
    if (menuOpen) {
      gsap.to(menuRef.current, {
        x: 0,
        duration: 0.6,
        ease: 'power3.out',
      })
    } else {
      gsap.to(menuRef.current, {
        x: '100%',
        duration: 0.6,
        ease: 'power3.in',
      })
    }
  }, [menuOpen])

  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      <div className="navi flex justify-between items-center px-4 bg-[var(--main-bg-color)] w-full h-20">
        <a href="#home">
          <p className="text-4xl font-semibold uppercase  text-black/90 ">Bicano</p>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex nav-sec">
          <ul className="navigation flex justify-between gap-16 uppercase">
            {navLinks.map((link) => (
              <li
                key={link.id}
                className="text-black/70 hover:text-black transition-all duration-300 ease-in-out"
              >
                <a href={`#${link.id}`} className="text-[1.4vw]">
                  {link.title}
                </a>
              </li>
            ))}
            <ul className="nav-btn flex gap-4">
              {/* <button className="hover:text-[#da8d2f] cursor-pointer">Sign In</button> */}
              <button className="  bg-red-400  text-white rounded hover:bg-[#da8d2f] cursor-pointer">
                sign-In / Register
              </button>
            </ul>
          </ul>
        </div>

        {/* Hamburger Icon (mobile only) */}
        <i
          id="menu-open"
          className="ri-menu-line text-3xl md:hidden cursor-pointer"
          onClick={() => setMenuOpen(true)}
        ></i>
      </div>

      {/* Mobile Slide Menu */}
      <div
        ref={menuRef}
        className=" fixed top-0 right-0 w-3/4 h-[100%] bg-black/90 backdrop-blur-md text-white flex flex-col items-center justify-center gap-10 uppercase md:hidden z-10"
        style={{ transform: 'translateX(100%)' }}
      >
        {/* Close Icon inside menu */}
        <i
          className="ri-close-line absolute top-10 right-10 text-5xl cursor-pointer hover:text-[#da8d2f] transition-all duration-300"
          onClick={() => setMenuOpen(false)}
        ></i>

        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={() => setMenuOpen(false)}
            className=" text-[4vw] leading-4 hover:text-[#da8d2f] transition-all duration-300"
          >
            {link.title}
          </a>
        ))}

        <div className=" flex-col gap-1 text-[4vw] leading-10 flex items-center">
          <button className="hover:text-[#da8d2f] cursor-pointer">Sign In</button>
          <button className=" w-60 h-14 bg-[#da8d2f] text-black rounded cursor-pointer hover:text-[#da8d2f] hover:bg-zinc-800 transition-all 0.3s ease-in-out ">
            Register
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
