"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowRight, X } from "lucide-react";
import type { TeamMember } from "@/content/team";

/** Portrait card; the whole card opens the full profile in a native <dialog>. The bio is always in the HTML. */
export function TeamMemberCard({ member }: { member: TeamMember }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = `${member.slug}-profile`;
  const close = () => dialog.current?.close();
  const native = member.native && (
    <span lang={member.native.lang} className="mt-1 block font-sans text-[0.8rem] font-medium tracking-normal text-slate sm:text-base">
      ({member.native.text})
    </span>
  );

  return (
    <>
      <article className="group relative">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-black sm:rounded-3xl">
          <Image
            src={member.photo}
            alt={`Portrait of ${member.name}`}
            fill
            sizes="(min-width: 1280px) 390px, (min-width: 1024px) 31vw, 48vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>
        <h3 className="mt-3 text-lg leading-tight font-bold text-black sm:mt-5 sm:text-2xl">
          {member.name}
          {native}
        </h3>
        <p className="mt-1 text-sm leading-snug font-medium text-primary-700 sm:mt-1.5 sm:text-base">{member.role}</p>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
          // The ::after layer stretches the tap area over the whole card
          className="mt-2 inline-flex min-h-8 items-center gap-1.5 text-sm font-semibold text-black underline-offset-4 group-hover:underline after:absolute after:inset-0 after:rounded-2xl sm:mt-3 sm:text-base"
        >
          Read profile
          <span className="sr-only">: {member.name}</span>
          <ArrowRight aria-hidden="true" className="size-4 text-primary-600 transition-transform group-hover:translate-x-1" />
        </button>
      </article>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="team-dialog m-auto max-h-[88dvh] w-[calc(100%-2rem)] max-w-4xl overflow-hidden rounded-3xl bg-white p-0 text-ink backdrop:bg-black/70 max-sm:mx-0 max-sm:mb-0 max-sm:w-full max-sm:max-w-none max-sm:rounded-b-none"
      >
        <div className="grid max-h-[88dvh] overflow-y-auto sm:grid-cols-[2fr_3fr] sm:overflow-hidden">
          <div className="relative hidden bg-black sm:block">
            <Image src={member.photo} alt="" fill sizes="360px" className="object-cover" />
          </div>
          <div className="p-6 sm:max-h-[88dvh] sm:min-h-[27rem] sm:overflow-y-auto sm:p-10">
            <div className="flex items-start gap-4 pr-12">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-full bg-black sm:hidden">
                <Image src={member.photo} alt="" fill sizes="80px" className="object-cover object-top" />
              </div>
              <div>
                <h3 id={titleId} className="text-2xl leading-tight font-bold text-black sm:text-4xl">
                  {member.name}
                  {native}
                </h3>
                <p className="mt-1.5 leading-snug font-medium text-primary-700">{member.role}</p>
              </div>
            </div>
            <div className="mt-5 space-y-4 leading-relaxed sm:mt-6">
              {member.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={close}
          className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full bg-mist text-black transition-colors hover:bg-primary-600 hover:text-white"
        >
          <X aria-hidden="true" className="size-5" />
          <span className="sr-only">Close profile</span>
        </button>
      </dialog>
    </>
  );
}
