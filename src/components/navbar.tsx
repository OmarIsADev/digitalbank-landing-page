import { useState } from "react";

type Link = {
  title: string;
  href: string;
};

const links: Link[] = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "About",
    href: "#",
  },
  {
    title: "Contact",
    href: "#",
  },
  {
    title: "Blog",
    href: "#",
  },
  {
    title: "Careers",
    href: "#",
  },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-nav-bg z-50 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center bg-nav-bg relative z-50">
        <img src="/images/logo-dark.svg" alt="logo" />
        <ul className="hidden lg:flex gap-8 text-xs">
          {links.map(({ href, title }) => (
            <li key={title}>
              <a href={href}>{title}</a>
            </li>
          ))}
        </ul>
        <button className="hidden lg:block linear-gradient primary-button text-xs">
          Request Invite
        </button>
        <button
          className="lg:hidden cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          <img
            src={
              isOpen ? "/images/icon-close.svg" : "/images/icon-hamburger.svg"
            }
            alt="menu toggle"
            className="w-6 h-6 object-contain"
          />
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full px-6 lg:hidden z-40 bg-linear-to-b from-primary-blue/50 to-transparent min-h-screen">
          <div className="bg-white rounded-md py-6 flex flex-col items-center gap-4 text-primary-blue font-medium mt-4 shadow-lg">
            {links.map(({ href, title }) => (
              <a key={title} href={href}>
                {title}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
