import { useTypewriter, Cursor } from "react-simple-typewriter";
import { FaFacebookF, FaLinkedinIn, FaReact, FaGithub, FaNodeJs } from "react-icons/fa";
import { SiTailwindcss, SiNextdotjs, SiMongodb, SiPostgresql, SiTypescript } from "react-icons/si";
import { FiDownload } from "react-icons/fi";
import { FadeIn } from "./FadeIn";
import Tilt from 'react-parallax-tilt';

const CV_HREF = "/Pranta_Das_Software_Engineer_CV.pdf";

const LeftBanner = () => {
  const [text] = useTypewriter({
    words: ["Software Engineer.", "React & Next.js Developer.", "Full Stack Developer."],
    loop: true,
    typeSpeed: 20,
    deleteSpeed: 10,
    delaySpeed: 3000,
  });
  return (
    <FadeIn className="w-full lgl:w-1/2 flex flex-col gap-10">
      <div className="flex flex-col items-center gap-5 text-center">
        <h4 className=" text-lg font-normal ">WELCOME TO MY WORLD</h4>
        <h1 className="text-6xl font-bold text-lightText ">
          HELLO,  <br /> I'm <span className="text-designColor capitalize">Pranta Das</span>
        </h1>
        <h2 className="text-4xl font-bold text-lightText">
          A <span>{text}</span>
          <Cursor cursorStyle="|" cursorColor="#E0A028" />
        </h2>

      </div>
      <Tilt >
        <div className="background-stripes tilt-scale">
          <div className="form">
            <p className="text-base font-bodyFont leading-6 tracking-wider text-mutedText text-justify">
              I'm Pranta Das, a Software Engineer based in Dhaka, Bangladesh. I build web applications and backend services with React, Next.js, TypeScript, Node.js, FastAPI, and Laravel — covering responsive interfaces, REST APIs, database migrations, webhook integrations, CMS customization, and technical SEO. I hold a B.Sc. in Computer Science and Engineering from AIUB with a CGPA of 3.84/4.00, and I am open to international opportunities and relocation. Outside of work, I watch movies and play football, cricket, and basketball.
            </p>
          </div>
        </div>
      </Tilt>

      <div className="flex flex-col gap-10 justify-between">
        <div>
          <h2 className="text-base uppercase font-titleFont mb-4">
            BEST SKILL ON
          </h2>
          <div className="flex flex-wrap gap-4">
            <span className="bannerIcon">
              <FaReact />
            </span>
            <span className="bannerIcon">
              <FaNodeJs />
            </span>
            <span className="bannerIcon">
              <SiMongodb />
            </span>
            <span className="bannerIcon">
              <SiPostgresql />
            </span>
            <span className="bannerIcon">
              <SiTypescript />
            </span>
            <span className="bannerIcon">
              <SiNextdotjs />
            </span>
            <span className="bannerIcon">
              <SiTailwindcss />
            </span>

          </div>
        </div>
        <div>
          <h2 className="text-base uppercase font-titleFont mb-4">
            Find me in
          </h2>
          <div className="flex flex-wrap gap-4">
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
            <a
              href={CV_HREF}
              download="Pranta_Das_Software_Engineer_CV.pdf"
              className="h-16 px-5 bg-designColor text-lightText text-sm uppercase tracking-wide inline-flex items-center justify-center gap-2 rounded-md hover:opacity-90 transition-opacity duration-300"
              aria-label="Download CV"
            >
              <FiDownload />
              Download CV
            </a>
          </div>
        </div>

      </div>
    </FadeIn>
  );
};

export default LeftBanner;
