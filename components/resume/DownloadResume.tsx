import { profile } from "@/content/profile";

export function DownloadResume({ className }: { className: string }) {
  return (
    <a className={className} href={profile.resumeFile} download>
      Download PDF
    </a>
  );
}
