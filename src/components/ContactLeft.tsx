import { FaFacebookF, FaLinkedinIn, FaGithub } from "react-icons/fa";
import { contactImg } from "../assets";

const ContactLeft = () => {
  return (
    <div className="w-full lgl:w-[35%] h-full bg-bodyColor border border-surface p-4 lgl:p-8 rounded-lg flex flex-col gap-8 justify-center">
      <img
        className="w-full h-64 object-cover rounded-lg mb-2"
        src={contactImg}
        alt="contactImg"
      />
      <div className="flex flex-col gap-4">
        <h3 className="text-3xl font-bold text-lightText">Pranta Das</h3>
        <p className="text-lg font-normal text-designColor">
          Software Engineer | React, Next.js, TypeScript
        </p>
        <p className="text-base text-mutedText tracking-wide">
          I develop web applications and backend services with React, Next.js, TypeScript, Node.js, FastAPI, and Laravel. My work includes responsive UI, REST APIs, database migrations, webhook integrations, and technical SEO. Based in Dhaka, and open to international opportunities and relocation.
        </p>
        <a
          href="/Pranta_Das_Software_Engineer_CV.pdf"
          download="Pranta_Das_Software_Engineer_CV.pdf"
          className="w-fit px-5 py-3 bg-designColor text-lightText text-sm uppercase tracking-wide inline-flex items-center justify-center rounded-md hover:opacity-90 transition-opacity duration-300"
        >
          Download CV
        </a>
        <p className="text-base text-mutedText flex items-center gap-2">
          Phone: <span className="text-lightText">+880 1863-618432</span>
        </p>
        <p className="text-base text-mutedText flex items-center gap-2">
          Email: <span className="text-lightText">daspranta7@gmail.com</span>
        </p>
      </div>

      <div>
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
    </div>
  );
};

export default ContactLeft;
