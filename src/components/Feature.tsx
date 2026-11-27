import { AiFillAppstore } from "react-icons/ai";
import { SiAntdesign } from "react-icons/si";
import { FaSearch } from "react-icons/fa";
import { HiOutlineServer } from "react-icons/hi";
import { MdWebhook } from "react-icons/md";
import Card from "./Card";
import Title from "./Title";
import { FadeIn } from "./FadeIn";

const Feature = () => {
  return (
    <section
      id="features"
      className="w-full py-20 border-b-[1px] border-b-surface"
    >
      <FadeIn>
        <Title title="What I do" des="Build products end to end" />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-20">
          <Card
            title="Web Applications"
            des="I build reusable, responsive interfaces with React, Next.js, TypeScript, Tailwind CSS, and shadcn/ui, and manage client state with Redux and TanStack Query."
            icon={<AiFillAppstore />}
          />
          <Card
            title="Backend Services"
            des="I develop backend services with Node.js, Express, NestJS, FastAPI, and Laravel, including authentication, CRUD workflows, and database work on PostgreSQL, MySQL, and MongoDB."
            icon={<HiOutlineServer />}
          />
          <Card
            title="APIs & Integrations"
            des="I design REST APIs, plan database migrations, and connect services with webhook-based communication, including AWS-backed activity and integration workflows."
            icon={<MdWebhook />}
          />
          <Card
            title="CMS & WordPress"
            des="I customize PHP and WordPress for article management, live preview, and CMS-based product features used by content teams."
            icon={<SiAntdesign />}
          />
          <Card
            title="Technical SEO"
            des="On Next.js products I improve metadata, structured data, sitemaps, and indexing so pages are easier for search engines and AI systems to understand."
            icon={<FaSearch />}
          />
        </div>
      </FadeIn>
    </section>
  );
};

export default Feature;
