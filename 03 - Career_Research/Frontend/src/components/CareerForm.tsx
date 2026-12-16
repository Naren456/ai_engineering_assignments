import { useState } from 'react';
import {
  Briefcase,
  ChevronDown,
  Loader2,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { EXPERIENCE_LEVELS, LOCATIONS } from '../types/career';
import type { CareerRequest } from '../types/career';

const selectClassName =
  'w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pr-10 pl-4 text-sm font-medium text-slate-800 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100';

const inputClassName =
  'w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-2 focus:ring-violet-100';

const labelClassName = 'text-sm font-semibold text-slate-800';

interface CareerFormProps {
  loading: boolean;
  onSubmit: (input: CareerRequest) => void;
}

export default function CareerForm({ loading, onSubmit }: CareerFormProps) {
  const [targetRole, setTargetRole] = useState('');
  const [skillsText, setSkillsText] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('Fresher');
  const [location, setLocation] = useState('India');
  const [weeksText, setWeeksText] = useState('');

  const canSubmit = targetRole.trim() !== '' && !loading;

  return (
    <section className="rounded-3xl border border-violet-100 bg-white p-6 shadow-card">
      <div className="flex items-center gap-3">
        <span className="rounded-xl bg-violet-100 p-2.5">
          <UserRound className="h-5 w-5 text-violet-600" />
        </span>
        <div>
          <h2 className="text-xl font-bold text-slate-900">Your Profile</h2>
          <p className="mt-0.5 text-sm text-muted">
            Tell us your target role and current skills — we&rsquo;ll research
            what&rsquo;s needed right now.
          </p>
        </div>
      </div>

      <form
        className="mt-6 space-y-5"
        onSubmit={(event) => {
          event.preventDefault();
          if (!canSubmit) return;

          const weeks = Number.parseInt(weeksText.trim(), 10);

          onSubmit({
            targetRole: targetRole.trim(),
            currentSkills: skillsText
              .split(',')
              .map((skill) => skill.trim())
              .filter(Boolean),
            experienceLevel,
            location,
            weeksAvailable:
              weeksText.trim() !== '' && Number.isInteger(weeks) && weeks > 0
                ? weeks
                : undefined,
          });
        }}
      >
        <div>
          <p className={labelClassName}>Target Role</p>
          <input
            type="text"
            value={targetRole}
            onChange={(event) => setTargetRole(event.target.value)}
            placeholder="e.g. Backend Developer"
            className={`${inputClassName} mt-2`}
          />
        </div>

        <div>
          <p className={labelClassName}>Current Skills</p>
          <textarea
            value={skillsText}
            onChange={(event) => setSkillsText(event.target.value)}
            rows={3}
            placeholder="JavaScript, Node.js, Express, MongoDB"
            className={`${inputClassName} mt-2`}
          />
          <p className="mt-1.5 text-xs text-muted">
            Separate with commas. Leave empty if you are just starting out.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className={labelClassName}>Experience Level</p>
            <div className="relative mt-2">
              <select
                value={experienceLevel}
                onChange={(event) => setExperienceLevel(event.target.value)}
                className={selectClassName}
                aria-label="Experience Level"
              >
                {EXPERIENCE_LEVELS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>

          <div>
            <p className={labelClassName}>Location</p>
            <div className="relative mt-2">
              <select
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                className={selectClassName}
                aria-label="Location"
              >
                {LOCATIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>
        </div>

        <div>
          <p className={labelClassName}>Weeks Available (optional)</p>
          <input
            type="number"
            min={1}
            max={52}
            value={weeksText}
            onChange={(event) => setWeeksText(event.target.value)}
            placeholder="4"
            className={`${inputClassName} mt-2`}
          />
          <p className="mt-1.5 text-xs text-muted">
            Roadmap length in weeks. Defaults to 4.
          </p>
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-violet-600 py-3.5 text-base font-semibold text-white shadow-pop transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Researching...
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5" />
              Research &amp; Build Roadmap
            </>
          )}
        </button>

        <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted">
          <Briefcase className="h-3.5 w-3.5" />
          Live web research — skills are checked against current postings.
        </p>
      </form>
    </section>
  );
}
