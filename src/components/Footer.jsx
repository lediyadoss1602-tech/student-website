import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import EduTrackLogo from './EduTrackLogo.jsx';

export default function Footer() {
  return (
    <footer className="bg-[#172B4D] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Link
              to="/"
              aria-label="EduTrack Home"
              className="inline-block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B]"
            >
              <EduTrackLogo light />
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-slate-300">
              EduTrack provides colleges, schools, and educational organizations with a
              clear framework for organizing student information, attendance tracking
              concepts, and structured academic reporting.
            </p>
          </div>

          <div className="md:col-span-2 space-y-3.5">
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-300 transition-colors hover:text-[#F59E0B]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-300 transition-colors hover:text-[#F59E0B]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/features" className="text-slate-300 transition-colors hover:text-[#F59E0B]">
                  Features
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-300 transition-colors hover:text-[#F59E0B]">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-300 transition-colors hover:text-[#F59E0B]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3.5">
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">
              Focus Areas
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/features" className="transition-colors hover:text-[#F59E0B]">
                  Student Records
                </Link>
              </li>
              <li>
                <Link to="/features" className="transition-colors hover:text-[#F59E0B]">
                  Attendance Clarity
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#F59E0B]">
                  Academic Reporting
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#F59E0B]">
                  Information Structure
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3.5">
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">
              Contact Details
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <span>420 University Commons, Academic District, Suite 300</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <span>+1 (555) 234-8910</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <span>info@edutrack-edu.org</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} EduTrack Educational Information Website. All rights reserved.</p>
          <p>Designed for Colleges &amp; Academic Institutions</p>
        </div>
      </div>
    </footer>
  );
}
