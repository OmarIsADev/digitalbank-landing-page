type social = {
  icon: string;
  href: string;
};

type link = {
  title: string;
  href: string;
};

const socials: social[] = [
  {
    icon: "/images/icon-facebook.svg",
    href: "#",
  },
  {
    icon: "/images/icon-youtube.svg",
    href: "#",
  },
  {
    icon: "/images/icon-twitter.svg",
    href: "#",
  },
  {
    icon: "/images/icon-pinterest.svg",
    href: "#",
  },
  {
    icon: "/images/icon-instagram.svg",
    href: "#",
  },
];

const links: link[][] = [
  [
    {
      title: "About Us",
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
  ],
  [
    {
      title: "Careers",
      href: "#",
    },
    {
      title: "Support",
      href: "#",
    },
    {
      title: "Privacy Policy",
      href: "#",
    },
  ],
];

function Footer() {
  return (
    <footer className="w-full items-center bg-primary-blue flex flex-col gap-4 pt-10">
      <div className="max-w-5xl w-full flex flex-col lg:flex-row justify-between pb-10 items-center lg:items-stretch gap-8 lg:gap-0">
        <div className="flex flex-col lg:grid lg:grid-cols-3 gap-8 lg:gap-16 w-fit justify-center items-center lg:items-start text-center lg:text-left">
          <div className="flex flex-col justify-between gap-8 lg:gap-4 items-center lg:items-start">
            <img
              className="max-w-36 h-10 overflow-hidden -mt-2"
              src="/images/logo-light.svg"
              alt="logo"
            />
            <div className="flex gap-4">
              {socials.map(({ href, icon }) => (
                <a key={href} href={href}>
                  <img src={icon} alt="social" />
                </a>
              ))}
            </div>
          </div>
          {links.map((group, index) => (
            <ul key={index} className="flex flex-col items-center lg:items-start">
              {group.map(({ href, title }) => (
                <li key={title}>
                  <a href={href}>{title}</a>
                </li>
              ))}
            </ul>
          ))}
        </div>

        <div className="flex flex-col items-center lg:items-end gap-6 lg:gap-4 mt-4 lg:mt-0">
          <button className="primary-button linear-gradient text-xs">
            Request Invite
          </button>
          <p className="text-sm">© Digitalbank. All Rights Reserved</p>
        </div>
      </div>

      <small>
        Challenge by{" "}
        <a href="https://www.frontendmentor.io?ref=challenge">
          Frontend Mentor
        </a>
        . Coded by{" "}
        <a className="text-white" href="https://omarisadev.me">
          Omar Saad
        </a>
        .
      </small>
    </footer>
  );
}

export default Footer;
