import type { Metadata } from "next";
import Link from "next/link";
import { PageName } from "@/components/layout/PageName";
import { Room } from "@/components/layout/Room";
import { DownloadResume } from "@/components/resume/DownloadResume";
import { ResumeSheet } from "@/components/resume/ResumeSheet";

export const metadata: Metadata = { title: "Résumé" };

export default function ResumePage() {
  return (
    <Room color="stone">
      <PageName word="Résumé" intro="One page. Read it here or keep a copy.">
        <div className="actions">
          <DownloadResume className="button" />
          <Link className="text-link" href="/work">
            See the work behind it
          </Link>
        </div>
      </PageName>
      <div className="block">
        <ResumeSheet />
      </div>
    </Room>
  );
}
