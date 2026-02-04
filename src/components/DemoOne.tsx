import {
  Navbar,
  NavBody,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavbarButton,
} from "@/components/ui/navabr"

import { useState } from "react"
import { WebGLShader } from "@/components/ui/web-gl-shader"
import { LiquidButton } from "@/components/ui/liquid-glass-button"

export default function DemoOne() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { name: "About", link: "#about" },
    { name: "Contact", link: "#contact" },
  ]

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Background shader */}
      <WebGLShader />

      {/* Navbar */}
      <Navbar>
        {/* Desktop Navbar */}
        <NavBody>
          <div className="flex w-full items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <span className="text-lg font-semibold text-white">
                Zentra
              </span>
            </div>

            {/* Nav Items - centered */}
            <div className="hidden flex-1 justify-center lg:flex">
              <div className="flex items-center gap-8">
                {navItems.map((item, idx) => (
                  <a
                    key={`link-${idx}`}
                    href={item.link}
                    className="text-sm font-medium text-neutral-300 transition hover:text-white"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Button */}
            <div className="flex items-center gap-2">
              <NavbarButton variant="dark">
                Try Zentra
              </NavbarButton>
            </div>
          </div>
        </NavBody>
      </Navbar>

      {/* Mobile Navbar */}
      <Navbar>
        <MobileNav>
          <MobileNavHeader>
            <span className="text-lg font-semibold text-black dark:text-white">
              Zentra
            </span>
            <MobileNavToggle
              isOpen={isOpen}
              onClick={() => setIsOpen(!isOpen)}
            />
          </MobileNavHeader>
          <MobileNavMenu isOpen={isOpen}>
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.link}
                className="text-neutral-700 dark:text-neutral-200"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <NavbarButton variant="dark" className="mt-4 w-full">
              Try Zentra
            </NavbarButton>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>

      {/* Hero */}
      <section className="relative z-10 flex min-h-screen items-center justify-center px-6 pt-32">
        <div className="mx-auto max-w-5xl text-center">
          <h1
            className="mb-6 text-5xl font-extrabold tracking-tight text-white md:text-7xl"
            style={{ textShadow: "0 10px 30px rgba(0,0,0,0.6)" }}
          >
            Your AI Health Companion
          </h1>

          <p className="mx-auto mb-8 max-w-3xl text-base text-white/75 md:text-xl">
            Instant, reliable answers to your health questions — powered by AI,
            designed to guide, not replace, professional care.
          </p>

          <div className="mb-10 flex items-center justify-center gap-2 text-green-400">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            <span className="text-sm">
              Available 24/7 • Privacy-first • Free to start
            </span>
          </div>

          <div className="flex justify-center">
            <LiquidButton
              size="xl"
              className="rounded-full border border-white/30 px-12 py-4 text-lg text-white transition hover:scale-105"
            >
              Ask Zentra Now
            </LiquidButton>
          </div>
        </div>
      </section>
    </div>
  )
}
