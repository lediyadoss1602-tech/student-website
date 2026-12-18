import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarClock,
  FileSpreadsheet,
  FolderCheck,
  Layers3,
  Network,
} from 'lucide-react';
import SafeImage from '../components/SafeImage.jsx';

const CONCEPT_SERVICES = [
  {
    number: '02',
    title: 'Attendance Monitoring Concepts',
    icon: CalendarClock,
    summary:
      'Structured attendance models designed to capture lecture, lab, and seminar participation cleanly across academic terms.',
    points: [
      'Weekly and monthly attendance consistency frameworks',
      'Early notification concepts for faculty advisors',
      'Clear term-percentage summaries without manual tallying',
    ],
  },
  {
    number: '03',
    title: 'Academic Record Organization',
    icon: FolderCheck,
    summary:
      'Reliable categorization of student enrollments, course registrations, and completed semester credentials across departments.',
    points: [
      'Cohort-based and department-based record indexing',
      'Chronological progression from admission to graduation',
      'Consistent naming and archival standards',
    ],
  },
  {
    number: '04',
    title: 'Educational Information Management',
    icon: Network,
    summary:
      'Cohesive institutional information architecture linking students, courses, faculty mentors, and academic calendars.',
    points: [
      'Cross-department data clarity and reduced duplication',
      'Accessible curriculum and term structure alignment',
      'Dependable administrative continuity year over year',
    ],
  },
];

export default function ServicesPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-[#F4F7FB] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#2563EB]">
            EduTrack Services · Educational Solutions
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#172B4D] text-balance sm:text-4xl lg:text-5xl">
            Structured Services for Academic Information Clarity
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            EduTrack outlines five core educational service pillars focused on helping
            colleges and academic institutions maintain orderly records and clear
            reporting.
          </p>
        </div>
      </section>

      {/* Featured Service 01: Student Information Organization */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 rounded-2xl border border-slate-200 bg-[#F4F7FB] p-6 sm:p-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center space-y-4 lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="font-display text-sm font-bold text-[#F59E0B] tabular-nums">
                  01
                </span>
                <span className="text-sm font-medium text-[#2563EB]">
                  Core Foundation
                </span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#172B4D] sm:text-3xl">
                Student Information Organization
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Every effective educational organization begins with orderly student
                profiles. Our Student Information Organization framework structures
                personal details, program enrollment, advisor assignments, and academic
                standing into a clean, dependable layout.
              </p>
              <ul className="space-y-2.5 pt-2 text-sm text-[#172B4D]/85">
                <li className="flex items-center gap-2.5">
                  <Layers3 className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                  <span>Unified profiles spanning enrollment, courses, and advising</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Layers3 className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                  <span>Clear separation of academic terms and departmental cohorts</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-xl border border-slate-200 bg-white">
                <SafeImage
                  src="/src/assets/images/services_record_org_1797572564097.jpg"
                  alt="Organized academic binders, student profile cards, and attendance ledger sheets"
                  fallbackTitle="Student Information Organization"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Services 02, 03, 04 Cards */}
          <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-3">
            {CONCEPT_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-150 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <span className="font-display text-sm font-bold text-[#F59E0B] tabular-nums">
                        {service.number}
                      </span>
                    </div>
                    <h2 className="mt-5 font-display text-xl font-bold text-[#172B4D]">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {service.summary}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-200 pt-5 text-sm text-slate-600">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          {/* Featured Service 05: Academic Reporting Solutions */}
          <div className="mt-10 grid grid-cols-1 items-stretch gap-10 rounded-2xl border border-slate-200 bg-[#172B4D] p-6 text-white sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-xl border border-white/10 bg-white">
                <SafeImage
                  src="/src/assets/images/services_academic_reports_1797572564853.jpg"
                  alt="Bound academic evaluation reports and structured performance charts on a desk"
                  fallbackTitle="Academic Reporting Solutions"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-4 lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="font-display text-sm font-bold text-[#F59E0B] tabular-nums">
                  05
                </span>
                <span className="text-sm font-medium text-blue-200">
                  Evaluation &amp; Insights
                </span>
              </div>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Academic Reporting Solutions
              </h2>
              <p className="text-base leading-relaxed text-slate-300">
                Academic Reporting Solutions transform scattered semester metrics into
                clear, readable summaries for department chairs, faculty advisors, and
                academic review committees.
              </p>
              <ul className="space-y-2.5 pt-2 text-sm text-slate-200">
                <li className="flex items-center gap-2.5">
                  <FileSpreadsheet className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <span>Structured semester performance and attendance overviews</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <FileSpreadsheet className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <span>Clean documentation ready for academic councils and reviews</span>
                </li>
              </ul>

              <div className="pt-4">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-3 text-sm font-semibold text-[#172B4D] transition-colors hover:bg-white whitespace-nowrap shrink-0"
                >
                  <span>Inquire About Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
