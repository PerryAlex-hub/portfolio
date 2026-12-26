import Link from "next/link";
import { Awards } from "@/components/experience/Awards";
import { Roles } from "@/components/experience/Roles";
import { Skills } from "@/components/experience/Skills";
import { Featured } from "@/components/home/Featured";
import { Opening } from "@/components/home/Opening";
import { Room } from "@/components/layout/Room";

export default function Home() {
  return (
    <>
      <Opening />
      <Featured />
      <Room color="slate">
        <div className="block">
          <h2 className="section-title">Where I&apos;ve worked</h2>
          <Roles />
          <Link className="text-link" href="/experience">
            More about each job
          </Link>
        </div>
      </Room>
      <Room color="stone">
        <Awards />
        <Skills />
      </Room>
    </>
  );
}
