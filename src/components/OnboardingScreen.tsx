import React from 'react';
import { IMAGES } from '../data/initialData';
import { MonogramLogo } from './MonogramLogo';

interface OnboardingScreenProps {
  onBeginJournal: () => void;
  onSignInArchive: () => void;
  onExploreAnonymously: () => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  onBeginJournal,
  onSignInArchive,
  onExploreAnonymously,
}) => {
  return (
    <div className="flex-1 flex flex-col w-full bg-surface min-h-screen">
      <div className="w-full max-w-6xl mx-auto px-5 md:px-10 py-8 md:py-12 flex-1 flex flex-col justify-center">
        {/* Top Editorial Seal */}
        <div className="flex justify-center md:justify-start mb-8">
          <div className="inline-flex items-center gap-2.5 bg-surface-container-low px-4 py-1.5 rounded-full shadow-sm border border-outline-variant/40">
            <div className="w-6 h-6 rounded-full overflow-hidden bg-surface flex items-center justify-center p-0.5">
              <MonogramLogo className="w-full h-full object-contain" alt="EliXR Insignia" />
            </div>
            <span className="text-[11px] font-semibold uppercase text-primary tracking-widest">
              EliXR Sanctuary
            </span>
          </div>
        </div>

        {/* Desktop 2-Column Editorial Split / Mobile Vertical Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Narrative & Vignette Column */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            <h1 className="font-display text-4xl sm:text-5xl text-on-surface leading-[1.18] font-normal max-w-lg text-balance mb-5">
              Your thoughts deserve a place to{' '}
              <span className="italic font-normal text-primary">bloom</span>.
            </h1>
            <p className="font-reading text-base sm:text-lg text-on-surface-variant max-w-md leading-relaxed mb-7">
              An intimate digital sanctuary where personal essays, quiet reflections, and literary crafts are cultivated with deliberate care and an intelligent writing mentor.
            </p>

            {/* Warm Visual Vignette */}
            <div className="w-full rounded-xl overflow-hidden shadow-sm relative bg-surface-container-high border border-outline-variant/30 mb-6 lg:mb-0">
              <img
                src={IMAGES.onboardingDesk}
                alt="Sunlit antique wooden writing desk with open linen journal and brass fountain pen"
                referrerPolicy="no-referrer"
                className="w-full h-48 sm:h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex items-end p-5">
                <div className="flex items-center gap-2 text-white">
                  <span className="material-symbols-outlined text-primary-fixed-dim text-base">
                    local_florist
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-widest">
                    Chapter I · The Art of Solitude
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Tenets, Quote & Call to Actions Column */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {/* Guiding Tenets */}
            <div className="w-full flex flex-col gap-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-semibold uppercase text-outline tracking-wider">
                  Guiding Tenets
                </span>
                <span className="text-[11px] font-semibold text-primary tabular-nums">
                  01 — 03
                </span>
              </div>

              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/25 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center shrink-0 text-primary">
                  <span className="material-symbols-outlined text-xl">ink_pen</span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold text-on-surface mb-0.5">
                    Distraction-Free Journaling
                  </h3>
                  <p className="font-reading text-sm text-on-surface-variant leading-relaxed">
                    Write in uninterrupted deep focus without endless feeds, notifications, or algorithmic noise.
                  </p>
                </div>
              </div>

              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/25 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-secondary-container flex items-center justify-center shrink-0 text-secondary">
                  <span className="material-symbols-outlined text-xl">auto_awesome</span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold text-on-surface mb-0.5">
                    Thoughtful Editorial Mentorship
                  </h3>
                  <p className="font-reading text-sm text-on-surface-variant leading-relaxed">
                    An intelligent literary presence that provides prose rhythm notes while honoring your authentic voice.
                  </p>
                </div>
              </div>

              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/25 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-tertiary-fixed flex items-center justify-center shrink-0 text-tertiary">
                  <span className="material-symbols-outlined text-xl">menu_book</span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold text-on-surface mb-0.5">
                    Curated Literature
                  </h3>
                  <p className="font-reading text-sm text-on-surface-variant leading-relaxed">
                    Discover timeless essays, poems, and prose from quiet, discerning voices across the world.
                  </p>
                </div>
              </div>
            </div>

            {/* Editorial Callout Quote */}
            <div className="w-full bg-surface-container-low px-5 py-4 rounded-xl flex items-start gap-3 border border-outline-variant/25">
              <span className="font-display text-primary text-2xl leading-none italic select-none">
                “
              </span>
              <p className="font-reading text-sm italic text-on-surface-variant flex-1 leading-relaxed">
                We do not write to be understood by everyone, but to remember who we were in the quiet moments.
              </p>
            </div>

            {/* Call to Actions */}
            <div className="w-full flex flex-col gap-3">
              <button
                type="button"
                onClick={onBeginJournal}
                className="w-full min-h-[48px] py-3.5 px-6 rounded-lg bg-inverse-surface text-inverse-on-surface shadow-md flex items-center justify-center gap-2 group hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer"
              >
                <span className="text-sm font-medium tracking-wide whitespace-nowrap">
                  Begin Your Journal
                </span>
                <span className="material-symbols-outlined text-primary-fixed-dim text-lg transition-transform group-hover:translate-x-0.5">
                  north_east
                </span>
              </button>

              <button
                type="button"
                onClick={onSignInArchive}
                className="w-full min-h-[48px] py-3.5 px-6 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant/40 shadow-xs flex items-center justify-center gap-2 hover:bg-surface-container-low active:scale-[0.99] transition-all cursor-pointer"
              >
                <span className="text-sm font-medium whitespace-nowrap">
                  Sign In to Your Archive
                </span>
              </button>

              <div className="flex flex-col items-center gap-1.5 pt-1 text-center">
                <button
                  type="button"
                  onClick={onExploreAnonymously}
                  className="text-xs font-medium text-primary hover:underline underline-offset-4 py-1.5 px-3 cursor-pointer"
                >
                  Continue exploring anonymously
                </button>
                <div className="flex items-center gap-1.5 text-outline">
                  <span className="material-symbols-outlined text-[14px]">lock</span>
                  <span className="text-[11px] font-semibold tracking-widest uppercase">
                    Encrypted · Private by Default
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
