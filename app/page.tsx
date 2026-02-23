"use client";
import { useEffect } from "react";
import Image from "next/image";
import { calculateSyncVersion, calculateNewVersion } from "./utils";
export default function Home() {
  useEffect(() => {
    console.log(
      calculateSyncVersion(calculateNewVersion(
        {
          web: "1.0.0",
          desktop: "1.5.0",
          agent: "1.0.4",
        },
        [
          "fix(web): corrected typo on the homepage",
          "feat(desktop): add new sidebar",
          "fix(core): fix linux update issue in the app-updater sdk",
          "feat(ci): added common deployment workflow",
          "feat(web): corrected typo on the homepage",
        ]
      ))
    );
  }, []);
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white sm:items-start">
        <Image
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black ">
            To get started, edit the page.tsx file.
          </h1>
        </div>
      </main>
    </div>
  );
}
