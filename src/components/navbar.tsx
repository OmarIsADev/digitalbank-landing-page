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
  return (
    <nav className="bg-nav-bg z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-3 items-center">
        <img src="/images/logo-dark.svg" alt="logo" />
        <ul className="flex gap-8 text-xs">
          {links.map(({ href, title }) => (
            <li key={title}>
              <a href={href}>{title}</a>
            </li>
          ))}
        </ul>
        <button className="linear-gradient primary-button text-xs justify-self-end">
          Request Invite
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
