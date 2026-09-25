import { Eye, Target } from 'lucide-react';

import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import {
  indexAboutSections,
  pickString,
  pickTranslationStrict,
} from '../../lib/content';
import type { AboutMissionVisionContentJson } from '../../types/content';

export default function MissionVision() {
  const { t, language } = useLanguage();

  const { data: sections } = usePublicContent();

  const missionVisionSection = indexAboutSections(sections).get(
    'about-mission-vision'
  );

  const translation = pickTranslationStrict(missionVisionSection, language);

  const contentJson = (translation?.contentJson ||
    {}) as AboutMissionVisionContentJson;

  const visionLabel = pickString(
    contentJson.visionLabel,
    t.missionVision.vision.label
  );
  const visionTitle = pickString(
    contentJson.visionTitle,
    t.missionVision.vision.title
  );
  const visionDescription = pickString(
    contentJson.vision,
    t.missionVision.vision.description
  );
  const missionLabel = pickString(
    contentJson.missionLabel,
    t.missionVision.mission.label
  );
  const missionTitle = pickString(
    contentJson.missionTitle,
    t.missionVision.mission.title
  );
  const missionDescription = pickString(
    contentJson.mission,
    t.missionVision.mission.description
  );

  return (
    <section className="bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:gap-10">
          <div className="rounded-3xl bg-[#247D72] p-7 text-white md:p-9 lg:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
              <Eye className="h-6 w-6" />
            </div>

            <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-[#DDF3EF]">
              {visionLabel}
            </p>

            <h2 className="mt-3 text-2xl font-bold leading-tight md:text-3xl">
              {visionTitle}
            </h2>

            <p className="mt-5 text-base leading-7 text-white/80 md:text-lg md:leading-8">
              {visionDescription}
            </p>
          </div>

          <div className="rounded-3xl bg-[#F4FBF9] p-7 md:p-9 lg:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DDF3EF] text-[#33A897]">
              <Target className="h-6 w-6" />
            </div>

            <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-[#247D72]">
              {missionLabel}
            </p>

            <h2 className="mt-3 text-2xl font-bold leading-tight text-[#183331] md:text-3xl">
              {missionTitle}
            </h2>

            <p className="mt-5 text-base leading-7 text-[#607572] md:text-lg md:leading-8">
              {missionDescription}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
