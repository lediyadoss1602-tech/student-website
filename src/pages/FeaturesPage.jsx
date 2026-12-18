import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  FileArchive,
  Layers,
  TrendingUp,
  Users,
} from 'lucide-react';

const FEATURES = [
  {
    number: '01',
    title: 'Student Information Management',
    icon: Users,
    description:
      'Provides a clear framework for organizing student profiles, enrollment details, academic program tracks, and advisor relationships in one coherent directory.',
    highlights: [
      'Consistent student profile structure',
      'Program & cohort classification',
      'Advisor and department linkage',
    ],
  },
  {
    number: '02',
    title: 'Attendance Tracking',
    icon: CalendarCheck,
    description:
      'Outlines structured attendance recording concepts across lectures, labs, and seminars so institutions can observe participation consistency throughout the term.',
    highlights: [
      'Course-by-course attendance logs',
      'Term participation overview',
      'Early absence awareness',
    ],
  },
  {
    number: '03',
    title: 'Academic Performance Monitoring',
    icon: TrendingUp,
    description:
      'Brings visibility to student coursework progress, internal assessments, and semester grade trajectories to support timely faculty guidance.',
    highlights: [
      'Term assessment summaries',
      'Subject milestone tracking',
      'Longitudinal progress clarity',
    ],
  },
  {
    number: '04',
    title: 'Student Record Management',
    icon: FileArchive,
    description:
      'Establishes dependable archiving standards for admissions history, course enrollments, and academic milestones from first registration through graduation.',
    highlights: [
      'Chronological academic history',
      'Unified registrar documentation',
      'Clean semester-to-semester continuity',
    ],
  },
  {
    number: '05',
    title: 'Academic Reports',
    icon: BarChart3,
    description:
      'Presents structured reporting concepts for term evaluations, attendance summaries, and departmental reviews in clean, easy-to-read formats.',
    highlights: [
      'Standardized term report layouts',
      'Attendance & performance pairing',
      'Ready for faculty & council review',
    ],
  },
  {
    number: '06',
    title: 'Easy Information Organization',
    icon: Layers,
    description:
      'Reduces administrative clutter by grouping academic data logically by department, semester, and cohort—helping staff locate information effortlessly.',
    highlights: [
      'Logical departmental categorization',
      'Minimal administrative friction',
      'Clear information hierarchy',
    ],
  },
];

export default function FeaturesPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-[#F4F7FB] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#2563EB]">
            EduTrack Features · Informational Overview
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#172B4D] text-balance sm:text-4xl lg:text-5xl">
            Structured Features for Modern Educational Organizations
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Discover the six core informational capabilities that define EduTrack’s
            approach to organizing student records, attendance tracking, and academic
            reporting.
          </p>
        </div>
      </section>

      {/* Six Feature Cards Grid */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F4F7FB] p-7 transition-all duration-150 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#172B4D] text-white">
                        <Icon className="h-5 w-5 text-[#F59E0B]" aria-hidden="true" />
                      </div>
                      <span className="font-display text-sm font-bold text-[#2563EB] tabular-nums">
                        {feature.number}
                      </span>
                    </div>

                    <h2 className="mt-5 font-display text-xl font-bold text-[#172B4D]">
                      {feature.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {feature.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-slate-200/80 pt-5 text-sm text-[#172B4D]/85">
                    {feature.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Conceptual Lifecycle Architecture Diagram */}
      <section className="bg-[#F4F7FB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-6">
                <p className="text-sm font-medium text-[#2563EB]">
                  Academic Term Alignment
                </p>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#172B4D] text-balance sm:text-3xl">
                  How Every Feature Connects Across a Semester
                </h2>
                <p className="text-base leading-relaxed text-slate-600">
                  In an organized college environment, student enrollment records inform
                  course rosters, attendance tracking reflects weekly engagement, and
                  performance monitoring flows directly into end-of-term academic reports.
                </p>
                <div className="pt-2">
                  <Link
                    to="/services"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
                  >
                    <span>Explore Our Services</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-slate-200 bg-[#F4F7FB] p-6">
                  <svg
                    viewBox="0 0 520 260"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Conceptual flow from Student Information to Attendance Tracking, Performance Monitoring, and Academic Reports"
                  >
                    <rect x="12" y="24" width="220" height="88" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                    <circle cx="42" cy="56" r="14" fill="#172B4D" />
                    <text x="42" y="61" textAnchor="middle" fill="#F59E0B" fontSize="11" fontWeight="700">01</text>
                    <text x="68" y="54" fill="#172B4D" fontSize="13" fontWeight="700">Student Information</text>
                    <text x="68" y="74" fill="#475569" fontSize="11">Profiles &amp; Cohorts</text>

                    <rect x="288" y="24" width="220" height="88" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                    <circle cx="318" cy="56" r="14" fill="#2563EB" />
                    <text x="318" y="61" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">02</text>
                    <text x="344" y="54" fill="#172B4D" fontSize="13" fontWeight="700">Attendance Tracking</text>
                    <text x="344" y="74" fill="#475569" fontSize="11">Term Participation</text>

                    <rect x="12" y="148" width="220" height="88" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                    <circle cx="42" cy="180" r="14" fill="#2563EB" />
                    <text x="42" y="185" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">03</text>
                    <text x="68" y="178" fill="#172B4D" fontSize="13" fontWeight="700">Performance Review</text>
                    <text x="68" y="198" fill="#475569" fontSize="11">Academic Milestones</text>

                    <rect x="288" y="148" width="220" height="88" rx="12" fill="#172B4D" />
                    <circle cx="318" cy="180" r="14" fill="#F59E0B" />
                    <text x="318" y="185" textAnchor="middle" fill="#172B4D" fontSize="11" fontWeight="700">04</text>
                    <text x="344" y="178" fill="#FFFFFF" fontSize="13" fontWeight="700">Academic Reports</text>
                    <text x="344" y="198" fill="#CBD5E1" fontSize="11">Institutional Insights</text>

                    <path d="M236 68 H282" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M276 62 L284 68 L276 74" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

                    <path d="M398 114 V142" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M122 114 V142" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />

                    <path d="M236 192 H282" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M276 186 L284 192 L276 198" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
