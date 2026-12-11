import { navLinks, brandLogo } from "../../data/data.js";
import { Bell, UserRound } from "lucide-react";

function Navbar({ links = navLinks }) {
  return (
    <>
      <nav className="navbar fixed z-10 top-0 left-0 font-hind h-17.5 w-full shadow max-xl:px-2 bg-white/50 backdrop-blur-md">
        <div className="container flex items-center justify-between h-full mx-auto">
          <a href="/" className="font-bold font-hind md:text-xl text-primary">
            {brandLogo.label}
          </a>
          <ul className="flex items-center gap-8 text-base font-semibold nav-menu max-xl:hidden text-primary">
            {links.map((link) => (
              <li className="hover:font-bold nav-link" key={link.id}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            <button className="relative p-2.5 rounded-full max-md:hidden">
              <Bell size={23} />
              <span className="absolute w-1.75 h-1.75 rounded-full bg-cyan top-2.75 right-3.25"></span>
            </button>
            <a
              href="/log-in"
              className="font-semibold text-white px-6 py-2.25 rounded-4xl bg-primary flex items-center justify-center"
            >
              লগ ইন
            </a>
            <a
              href="/profile"
              className="p-2.5 rounded-full bg-cyan/10 max-md:hidden"
            >
              <UserRound size={22} />
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
