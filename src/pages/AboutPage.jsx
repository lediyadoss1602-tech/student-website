import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  GraduationCap,
  ShieldCheck,
  Target,
} from 'lucide-react';
import SafeImage from '../components/SafeImage.jsx';

const WHY_CHOOSE = [
  {
    number: '01',
    title: 'Built Around Real Academic Workflows',
    description:
      'Designed specifically around semester calendars, course cohorts, advising cycles, and departmental reporting rather than generic business templates.',
  },
  {
    number: '02',
    title: 'Clarity Over Complexity',
    description:
      'Information is structured cleanly so educators and academic staff can understand student history and attendance trends at a glance.',
  },
  {
    number: '03',
    title: 'Consistent Record Standards',
    description:
      'Every student profile, attendance summary, and term report follows a uniform academic structure across departments.',
  },
  {
    number: '04',
    title: 'Focused on Learning Outcomes',
    description:
      'By reducing manual filing overhead, institutions can channel more energy into instruction, mentoring, and student engagement.',
  },
];

const BENEFITS = [
  {
    audience: 'For Academic Administrators',
    icon: ShieldCheck,
    items: [
      'Maintain clean, standardized student enrollment records across academic years.',
      'Access reliable attendance summaries for institutional reviews and compliance.',
      'Eliminate duplicate paperwork across departments and registrar offices.',
    ],
  },
  {
    audience: 'For Faculty & Advisors',
    icon: GraduationCap,
    items: [
      'Spot irregular attendance patterns early in the semester before exams approach.',
      'Review academic progress alongside attendance context during advising meetings.',
      'Prepare structured end-of-term performance summaries with less manual effort.',
    ],
  },
  {
    audience: 'For Students & Learning Communities',
    icon: CheckCircle2,
    items: [
      'Benefit from transparent, well-documented academic milestones and transcripts.',
      'Receive timely academic guidance supported by accurate term records.',
      'Experience smoother coordination between departments, classes, and advisors.',
    ],
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-[#F4F7FB] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#2563EB]">
            About EduTrack · Institutional Overview
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#172B4D] text-balance sm:text-4xl lg:text-5xl">
            Bringing Clarity and Structure to Student Information
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Learn how EduTrack conceptualizes organized student records, dependable
            attendance tracking, and academic reporting for modern colleges and
            educational organizations.
          </p>
        </div>
      </section>

      {/* Introduction & What is EduTrack */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center space-y-5 lg:col-span-6">
              <p className="text-sm font-medium text-[#2563EB]">
                What is EduTrack?
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#172B4D] text-balance sm:text-3xl">
                An Educational Framework for Organized Student Management
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                EduTrack is an educational information initiative dedicated to presenting
                clear, structured practices for managing student data in colleges,
                universities, and training institutes. Rather than letting essential
                records remain scattered across isolated files, EduTrack brings together
                student profiles, attendance concepts, and academic evaluations into one
                cohesive model.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                Our goal is straightforward: help academic communities understand how
                well-organized information leads to better advising, stronger attendance
                awareness, and more rewarding learning environments.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F7FB]">
                <SafeImage
                  src="/src/assets/images/about_campus_study_1797572564929.jpg"
                  alt="Sunlit university hall representing EduTrack academic organization"
                  fallbackTitle="EduTrack Academic Hall"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#F4F7FB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#172B4D] text-white">
                <Compass className="h-6 w-6 text-[#F59E0B]" aria-hidden="true" />
              </div>
              <h2 className="mt-6 font-display text-2xl font-bold text-[#172B4D]">
                Our Vision
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                To set a clear standard for educational record organization where every
                college and school can rely on transparent, accurate student information
                to support thoughtful teaching and student success.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                <Target className="h-6 w-6 text-white" aria-hidden="true" />
              </div>
              <h2 className="mt-6 font-display text-2xl font-bold text-[#172B4D]">
                Our Mission
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                To simplify how educational institutions structure student profiles,
                attendance monitoring concepts, and academic performance reports—reducing
                administrative friction and keeping the focus squarely on learning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose EduTrack */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2563EB]">
              Institutional Principles
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#172B4D] text-balance sm:text-3xl">
              Why Choose EduTrack?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Four foundational qualities that distinguish an intentional academic
              information model.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {WHY_CHOOSE.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-slate-200 bg-[#F4F7FB] p-7 transition-colors duration-150 hover:bg-white"
              >
                <span className="font-display text-sm font-bold text-[#F59E0B] tabular-nums">
                  {item.number}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#172B4D]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits of Organized Student Information & Attendance Tracking */}
      <section className="bg-[#F4F7FB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2563EB]">
              Impact Across Campus
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#172B4D] text-balance sm:text-3xl">
              Benefits of Organized Student Information &amp; Attendance Tracking
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Structured record-keeping creates measurable everyday value for every
              participant in an educational institution.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {BENEFITS.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.audience}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#172B4D]">
                      {group.audience}
                    </h3>
                  </div>
                  <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600">
                    {group.items.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
            <div>
              <h3 className="font-display text-xl font-bold text-[#172B4D]">
                Explore the Six Core Features of EduTrack
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                See how each informational pillar supports student records and academic clarity.
              </p>
            </div>
            <Link
              to="/features"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
            >
              <span>Explore Features</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
