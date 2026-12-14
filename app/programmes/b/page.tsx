import { programmeById } from "@/content/programmes";
import { ProgrammeSwitcher, ProgrammeWorkspace } from "@/components/programme-workspace";

export const metadata = { title: "Programme B · Structural Prime Generation" };

export default function ProgrammeBPage() {
  const programme = programmeById("B");
  return (
    <>
      <ProgrammeWorkspace programme={programme} />
      <div className="mx-auto max-w-6xl px-5 pb-8 sm:px-8">
        <ProgrammeSwitcher current="B" />
      </div>
    </>
  );
}
