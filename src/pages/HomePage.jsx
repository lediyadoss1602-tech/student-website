import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  CalendarCheck,
  FolderKanban,
  TrendingUp,
  Users,
} from 'lucide-react';
import SafeImage from '../components/SafeImage.jsx';

const PILLARS = [
  {
    code: '01',
    title: 'Unified Student Records',
    detail: 'Structured academic profiles organized across terms and departments.',
  },
  {
    code: '02',
    title: 'Consistent Attendance Clarity',
    detail: 'Clear participation frameworks that help faculty spot gaps early.',
  },
  {
    code: '03',
    title: 'Term-by-Term Progress',
    detail: 'Readable performance summaries designed for advisors and educators.',
  },
  {
    code: '04',
    title: 'Institutional Reliability',
    detail: 'Standardized information architecture suited for modern campuses.',
  },
];

const PURPOSE_POINTS = [
  {
    number: '01.',
    title: 'Eliminate Scattered Administrative Files',
    description:
      'Colleges and academic departments frequently juggle disconnected spreadsheets, paper registers, and departmental folders. EduTrack outlines a unified approach where student details stay coherent from admission through graduation.',
  },
  {
    number: '02.',
    title: 'Support Proactive Academic Advising',
    description:
      'When attendance patterns and coursework milestones are clearly organized, faculty advisors spend less time searching for records and more time mentoring students toward successful term outcomes.',
  },
  {
    number: '03.',
    title: 'Maintain Accurate Institutional Memory',
    description:
      'Clear record standards ensure every semester leaves a dependable trail of academic summaries, enrollment histories, and departmental reports for accreditation and planning.',
  },
];

const HOME_FEATURES = [
  {
    title: 'Student Information Management',
    description:
      'Centralized student profiles covering enrollment history, program tracks, contact details, and advisor assignments in one organized structure.',
    icon: Users,
    featured: true,
  },
  {
    title: 'Attendance Tracking',
    description:
      'Structured attendance monitoring concepts that capture daily presence, term averages, and early engagement trends across courses.',
    icon: CalendarCheck,
    featured: false,
  },
  {
    title: 'Academic Performance Monitoring',
    description:
      'Clear overview of assessment milestones, semester progression, and subject-wise achievement without clutter.',
    icon: TrendingUp,
    featured: false,
  },
  {
    title: 'Academic Reports & Record Clarity',
    description:
      'Well-formatted academic summaries and structured record organization built for faculty reviews and institutional documentation.',
    icon: BarChart3,
    featured: true,
  },
];

export default function HomePage() {
  const scrollToPurpose = () => {
    const el = document.getElementById('purpose');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="mb-4 text-sm font-medium text-[#2563EB]">
                EduTrack Educational Platform · Academic Organization
              </p>
              <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#172B4D] text-balance sm:text-4xl lg:text-[3.25rem] lg:leading-[1.12]">
                Smart Student Management for a Better Learning Experience
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                EduTrack presents a structured, thoughtful framework for colleges and
                educational organizations to organize student records, understand
                attendance patterns, and present clear academic progress across every
                semester.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={scrollToPurpose}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1D4ED8] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <Link
                  to="/about"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#172B4D] transition-all duration-150 hover:border-[#172B4D] hover:bg-[#F4F7FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] whitespace-nowrap shrink-0"
                >
                  <span>Learn About Us</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F7FB] shadow-sm">
                <SafeImage
                  src="/src/assets/images/hero_edutrack_illustration_1797572564252.jpg"
                  alt="College students and an academic advisor reviewing structured notebooks and academic calendars together"
                  fallbackTitle="EduTrack Academic Collaboration"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Institutional Pillars Strip */}
          <div className="mt-14 grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-[#F4F7FB] p-6 sm:grid-cols-2 lg:grid-cols-4 lg:p-8">
            {PILLARS.map((pillar) => (
              <div key={pillar.code} className="space-y-2">
                <p className="font-display text-xs font-bold tracking-wider text-[#F59E0B] tabular-nums">
                  {pillar.code}
                </p>
                <h2 className="font-display text-base font-semibold text-[#172B4D]">
                  {pillar.title}
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Purpose of EduTrack Section */}
      <section id="purpose" className="bg-[#F4F7FB] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2563EB]">
              Our Institutional Purpose
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#172B4D] text-balance sm:text-3xl lg:text-4xl">
              Why Organized Student Information Matters
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Every thriving educational institution depends on dependable, easy-to-navigate
              student records. EduTrack highlights how structured organization supports
              clarity for administrators, faculty, and learners alike.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <SafeImage
                  src="/src/assets/images/about_campus_study_1797572564929.jpg"
                  alt="Modern university library and academic administration hall with sunlit arched windows"
                  fallbackTitle="Modern Campus Learning Environment"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              {PURPOSE_POINTS.map((point) => (
                <div
                  key={point.number}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition-transform duration-150 hover:-translate-y-0.5 sm:p-7"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-display text-lg font-bold text-[#2563EB] tabular-nums">
                      {point.number}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#172B4D]">
                        {point.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Important Website Features Section */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#2563EB]">
                Core Website Capabilities
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#172B4D] text-balance sm:text-3xl lg:text-4xl">
                Key Pillars of the EduTrack Framework
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Explore the essential concepts behind well-structured student management,
                from organized records to clear academic reporting.
              </p>
            </div>
            <Link
              to="/features"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#172B4D] whitespace-nowrap shrink-0"
            >
              <span>View All 6 Features</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
            {HOME_FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className={`flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F4F7FB] p-7 transition-all duration-150 hover:border-[#2563EB]/40 hover:bg-white hover:shadow-sm ${
                    feature.featured ? 'md:col-span-7' : 'md:col-span-5'
                  }`}
                >
                  <div>
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#172B4D] text-white">
                      <Icon className="h-5 w-5 text-[#F59E0B]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-[#172B4D]">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {feature.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/80">
                    <Link
                      to="/features"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] transition-colors hover:text-[#172B4D]"
                    >
                      <span>Read feature overview</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Institutional Callout Banner */}
      <section className="bg-[#F4F7FB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-[#172B4D] px-6 py-10 text-white sm:px-10 sm:py-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-2 text-sm font-medium text-[#F59E0B]">
                <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                <span>Built for Educational Institutions</span>
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white text-balance sm:text-3xl">
                Ready to Explore How EduTrack Organizes Academic Services?
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Browse our dedicated Services overview or get in touch with our team to
                learn more about our student information concepts.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/services"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-3 text-sm font-semibold text-[#172B4D] transition-all duration-150 hover:bg-[#D97706] hover:text-white whitespace-nowrap shrink-0"
              >
                <FolderKanban className="h-4 w-4" aria-hidden="true" />
                <span>Explore Services</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/10 whitespace-nowrap shrink-0"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
