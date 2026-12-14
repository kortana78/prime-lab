import { programmeById } from "@/content/programmes";
import { ProgrammeSwitcher, ProgrammeWorkspace } from "@/components/programme-workspace";

export const metadata = { title: "Programme A · Low-Complexity Primality Testing" };

export default function ProgrammeAPage() {
  const programme = programmeById("A");
  return (
    <>
      <ProgrammeWorkspace programme={programme} />
      <div className="mx-auto max-w-6xl px-5 pb-8 sm:px-8">
        <ProgrammeSwitcher current="A" />
      </div>
    </>
  );
}
