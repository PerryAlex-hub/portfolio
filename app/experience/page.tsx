import type { Metadata } from "next";
import { Awards } from "@/components/experience/Awards";
import { Education } from "@/components/experience/Education";
import { Roles } from "@/components/experience/Roles";
import { PageName } from "@/components/layout/PageName";
import { Room } from "@/components/layout/Room";

export const metadata: Metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <>
      <Room color="stone">
        <PageName
          word="Experience"
          intro="The product teams I have built with, on web, mobile and backend."
        />
        <div className="block">
          <Roles detailed />
        </div>
      </Room>
      <Room color="wine">
        <Awards />
      </Room>
      <Room color="pine">
        <Education />
      </Room>
    </>
  );
}
