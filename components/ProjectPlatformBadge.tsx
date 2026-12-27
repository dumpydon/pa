import Image from "next/image";
import type { Project } from "@/data/projects";
import { Apple } from "./Icons";

export function ProjectPlatformBadge({ platform }: { platform: Project["platform"] }) {
  if (!platform) return null;

  return (
    <span className="project-platform-badge">
      {platform === "macOS"
        ? <Apple />
        : <Image src="/platforms/chrome.svg" alt="" aria-hidden="true" width={26} height={26} />}
      <span>{platform}</span>
    </span>
  );
}
