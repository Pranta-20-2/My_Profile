import { useState } from "react";
import { Link } from "react-scroll";
import { FiMenu } from "react-icons/fi";
import { MdClose } from "react-icons/md";
import { FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import { logo } from "../assets";
import { navLinksdata } from "../constants";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  return (
    <div className="w-full h-24 sticky top-0 z-50 backdrop-blur-2xl transition-colors bg-bodyColor/80 mx-auto flex justify-between items-center font-titleFont border-b-[1px] border-b-surface px-10">
      <div className="w-[200px] ">
        <img className="brightness-0" src={logo} alt="logo" />
      </div>
      <div>
        <ul className="hidden mdl:inline-flex items-center gap-6 lg:gap-10">
          {navLinksdata.map(({ _id, title, link }) => (
            <li
              className="text-base font-normal text-mutedText tracking-wide cursor-pointer hover:text-designColor duration-300"
              key={_id}
            >
              <Link
                activeClass="active"
                to={link}
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
              >
                {title}
              </Link>
            </li>
          ))}
          <li>
            <a
              href="/Pranta_Das_Software_Engineer_CV.pdf"
              download="Pranta_Das_Software_Engineer_CV.pdf"
              className="text-sm uppercase tracking-wide text-lightText bg-designColor border border-designColor hover:opacity-90 duration-300 px-4 py-2 rounded-md inline-flex items-center gap-2"
            >
              <FiDownload />
              CV
            </a>
          </li>
        </ul>
        <span
          onClick={() => setShowMenu(!showMenu)}
          className="text-xl mdl:hidden bg-surface w-10 h-10 inline-flex items-center justify-center rounded-full text-lightText cursor-pointer"
        >
          <FiMenu />
        </span>
        {showMenu && (
          <div className="w-[80%] h-screen mdl:hidden overflow-scroll absolute top-0 left-0 bg-bodyColor border-r border-surface p-4 scrollbar-hide">
            <div className="flex flex-col gap-8 py-2 relative">
              <div>
                <img className="w-32 brightness-0" src={logo} alt="logo" />
                <p className="text-sm text-mutedText mt-2">
                  Software Engineer in Dhaka building web applications and
                  backend services with React, Next.js, TypeScript, and Node.js.
                  Open to international opportunities.
                </p>
              </div>
              <ul className="flex flex-col gap-4">
                {navLinksdata.map((item) => (
                  <li
                    key={item._id}
                    className="text-base font-normal text-mutedText tracking-wide cursor-pointer hover:text-designColor duration-300"
                  >
                    <Link
                      onClick={() => setShowMenu(false)}
                      activeClass="active"
                      to={item.link}
                      spy={true}
                      smooth={true}
                      offset={-70}
                      duration={500}
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href="/Pranta_Das_Software_Engineer_CV.pdf"
                    download="Pranta_Das_Software_Engineer_CV.pdf"
                    onClick={() => setShowMenu(false)}
                    className="text-base font-normal text-lightText tracking-wide hover:text-designColor duration-300 inline-flex items-center gap-2"
                  >
                    <FiDownload />
                    Download CV
                  </a>
                </li>
              </ul>
              <div className="flex flex-col gap-4">
                <h2 className="text-base uppercase font-titleFont mb-4">
                  Find me in
                </h2>
                <div className="flex gap-4">
                  <a href="https://github.com/Pranta-20-2" target="_blank">
                    <span className="bannerIcon">
                      <FaGithub />
                    </span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/daspranta20/"
                    target="_blank"
                  >
                    <span className="bannerIcon">
                      <FaLinkedinIn />
                    </span>
                  </a>
                  <a href="https://www.facebook.com/prantadas07" target="_blank">
                    <span className="bannerIcon">
                      <FaFacebookF />
                    </span>
                  </a>
                </div>
              </div>
              <span
                onClick={() => setShowMenu(false)}
                className="absolute top-4 right-4 text-mutedText hover:text-designColor duration-300 text-2xl cursor-pointer"
              >
                <MdClose />
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
