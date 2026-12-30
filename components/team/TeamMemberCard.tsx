"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowLeft, ArrowRight, Plus, X } from "lucide-react";
import type { TeamMember } from "@/content/team";

const dialogId = (m: TeamMember) => `${m.slug}-dialog`;

/**
 * Portrait card; the whole card opens the full profile in a native <dialog>, which can step to the
 * previous and next person. The bio is always in the HTML.
 * Phones: caption under the photo. Tablet and up: caption on the dark foot of the portrait.
 */
export function TeamMemberCard({
  member,
  previous,
  next,
  wideOnPhone = false,
}: {
  member: TeamMember;
  previous: TeamMember;
  next: TeamMember;
  /** Phones: photo and caption side by side across both columns */
  wideOnPhone?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = `${member.slug}-profile`;
  const close = () => dialog.current?.close();
  const goTo = (m: TeamMember) => {
    close();
    (document.getElementById(dialogId(m)) as HTMLDialogElement | null)?.showModal();
  };

  return (
    <>
      <article
        className={`group relative sm:overflow-hidden sm:rounded-3xl ${wideOnPhone ? "max-sm:grid max-sm:grid-cols-2 max-sm:grid-rows-[1fr_auto_auto_1fr] max-sm:gap-x-4" : ""}`}
      >
        <div className={`relative aspect-[4/5] ${wideOnPhone ? "max-sm:col-start-1 max-sm:row-span-4 max-sm:row-start-1" : ""} overflow-hidden rounded-2xl bg-[#1c1c1c] sm:rounded-none`}>
          <Image
            src={member.photo}
            alt={`Portrait of ${member.name}`}
            fill
            sizes="(min-width: 1280px) 400px, (min-width: 1024px) 31vw, 48vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-3/5 bg-gradient-to-t from-black via-black/70 to-transparent sm:block" />
        </div>
        <div className={`sm:absolute sm:inset-x-0 sm:bottom-0 sm:p-6 sm:pr-20 md:p-4 md:pr-16 lg:p-7 lg:pr-20 ${wideOnPhone ? "max-sm:col-start-2 max-sm:row-start-2" : "max-sm:mt-3"}`}>
          <h3 className="text-xl leading-tight font-bold text-white sm:text-[1.75rem] md:text-xl lg:text-[1.75rem]">{member.name}</h3>
          <p className="mt-1 text-sm leading-snug text-white/80 sm:mt-1.5 sm:text-base md:text-sm lg:text-base">{member.role}</p>
        </div>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
          // The ::after layer stretches the tap area over the whole card
          className={`mt-2 inline-flex min-h-8 items-center justify-self-start ${wideOnPhone ? "max-sm:col-start-2 max-sm:row-start-3" : ""} gap-1.5 text-sm font-semibold text-white after:absolute after:inset-0 after:rounded-2xl sm:absolute sm:right-6 sm:bottom-6 sm:mt-0 md:right-4 md:bottom-4 lg:right-6 lg:bottom-6 sm:after:-top-[60rem] sm:after:-right-6 sm:after:-bottom-6 sm:after:-left-[60rem]`}
        >
          <span className="sm:sr-only">
            Read profile<span className="sr-only">: {member.name}</span>
          </span>
          <span className="flex size-6 items-center justify-center rounded-full bg-primary-600 transition-[background-color,color,rotate] duration-300 group-hover:rotate-90 group-hover:bg-white group-hover:text-primary-600 sm:size-11">
            <Plus aria-hidden="true" className="size-4 sm:size-5" />
          </span>
        </button>
      </article>

      <dialog
        ref={dialog}
        id={dialogId(member)}
        aria-labelledby={titleId}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="team-dialog m-auto max-h-[88dvh] w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-3xl bg-white p-0 text-ink backdrop:bg-black/80 max-sm:mx-0 max-sm:mb-0 max-sm:w-full max-sm:max-w-none max-sm:rounded-b-none"
      >
        <div className="flex max-h-[88dvh] flex-col">
          <header className="bg-primary-600 px-5 py-4 pr-20 text-white sm:px-10 sm:py-8 sm:pr-24">
            {/* Takes focus on open, so the profile is read from its title and no button looks pre-selected */}
            <h3 id={titleId} tabIndex={-1} autoFocus className="text-[1.75rem] leading-tight font-bold outline-none focus-visible:outline-none sm:text-4xl">
              {member.name}
            </h3>
            <p className="mt-1 leading-snug font-medium sm:text-lg">{member.role}</p>
          </header>
          <div className="space-y-4 overflow-y-auto overscroll-contain p-5 leading-relaxed sm:px-10 sm:py-8 sm:text-[1.0625rem]">
            {member.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <nav aria-label="Other team members" className="grid grid-cols-2 border-t border-line text-sm font-semibold text-black sm:text-base">
            <button type="button" onClick={() => goTo(previous)} className="flex min-h-14 items-center gap-2.5 border-r border-line px-4 text-left transition-colors hover:bg-mist sm:px-10">
              <ArrowLeft aria-hidden="true" className="size-4 shrink-0 text-primary-600" />
              <span>
                <span className="sr-only">Previous: </span>
                {previous.name}
              </span>
            </button>
            <button type="button" onClick={() => goTo(next)} className="flex min-h-14 items-center justify-end gap-2.5 px-4 text-right transition-colors hover:bg-mist sm:px-10">
              <span>
                <span className="sr-only">Next: </span>
                {next.name}
              </span>
              <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-primary-600" />
            </button>
          </nav>
        </div>
        <button
          type="button"
          onClick={close}
          className="absolute top-4 right-4 flex sm:top-7 size-11 items-center justify-center rounded-full bg-black/25 text-white transition-colors hover:bg-white hover:text-primary-700 focus-visible:outline-white sm:right-7"
        >
          <X aria-hidden="true" className="size-5" />
          <span className="sr-only">Close profile</span>
        </button>
      </dialog>
    </>
  );
}
