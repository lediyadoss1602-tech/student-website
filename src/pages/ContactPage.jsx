import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Share2,
  Twitter,
} from 'lucide-react';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [socialNotice, setSocialNotice] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = 'Please provide a subject for your inquiry.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  const handleSocialClick = (network) => {
    setSocialNotice(`EduTrack ${network} profile information is part of our institutional directory.`);
  };

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-[#F4F7FB] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#2563EB]">
            Contact EduTrack · Get in Touch
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#172B4D] text-balance sm:text-4xl lg:text-5xl">
            Connect With Our Educational Team
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Have questions about EduTrack’s student organization framework, features,
            or academic reporting concepts? Send us a message using the form below.
          </p>
        </div>
      </section>

      {/* Contact Form & Information Grid */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-[#F4F7FB] p-6 sm:p-9">
                <h2 className="font-display text-2xl font-bold text-[#172B4D]">
                  Send an Inquiry
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Fill out the fields below and our academic coordination office will
                  review your message.
                </p>

                {submitted ? (
                  <div
                    role="status"
                    className="mt-8 rounded-2xl border border-emerald-200 bg-white p-7 text-center sm:p-10"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                      <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-[#172B4D]">
                      Inquiry Received
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                      Thank you, <span className="font-semibold text-[#172B4D]">{formData.name}</span>. Your message regarding{' '}
                      <span className="font-semibold text-[#172B4D]">"{formData.subject}"</span> has been recorded in this demonstration preview.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-semibold text-[#172B4D]"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Dr. Sarah Jenkins"
                          aria-invalid={Boolean(errors.name)}
                          className={`mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#172B4D] placeholder:text-slate-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#2563EB] ${
                            errors.name ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold text-[#172B4D]"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="sarah.jenkins@college.edu"
                          aria-invalid={Boolean(errors.email)}
                          className={`mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#172B4D] placeholder:text-slate-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#2563EB] ${
                            errors.email ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-sm font-semibold text-[#172B4D]"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Academic Records Information Request"
                        aria-invalid={Boolean(errors.subject)}
                        className={`mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#172B4D] placeholder:text-slate-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#2563EB] ${
                          errors.subject ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.subject && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.subject}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-[#172B4D]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share details about your college department or question..."
                        aria-invalid={Boolean(errors.message)}
                        className={`mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#172B4D] placeholder:text-slate-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#2563EB] ${
                          errors.message ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-7 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] cursor-pointer"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Message</span>
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Contact Information & Social Media */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-[#172B4D] p-7 text-white sm:p-8">
                <h2 className="font-display text-xl font-bold text-white">
                  Contact Information
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Reach our academic information desk during standard campus hours.
                </p>

                <ul className="mt-7 space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F59E0B]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">Campus Office</p>
                      <p className="mt-0.5 text-slate-300">
                        420 University Commons, Academic District, Suite 300
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F59E0B]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">Phone</p>
                      <p className="mt-0.5 text-slate-300 tabular-nums">
                        +1 (555) 234-8910
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F59E0B]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">Email</p>
                      <p className="mt-0.5 text-slate-300">info@edutrack-edu.org</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F59E0B]">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">Office Hours</p>
                      <p className="mt-0.5 text-slate-300">
                        Monday – Friday · 8:30 AM – 5:00 PM
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F4F7FB] p-7">
                <h2 className="font-display text-lg font-bold text-[#172B4D]">
                  Connect on Social Channels
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Follow EduTrack academic updates and institutional resources.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleSocialClick('LinkedIn')}
                    aria-label="EduTrack on LinkedIn"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#172B4D] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white cursor-pointer"
                  >
                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSocialClick('Twitter')}
                    aria-label="EduTrack on Twitter"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#172B4D] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white cursor-pointer"
                  >
                    <Twitter className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSocialClick('Academic Portal')}
                    aria-label="EduTrack Web Directory"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#172B4D] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white cursor-pointer"
                  >
                    <Globe className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSocialClick('Community Share')}
                    aria-label="Share EduTrack"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#172B4D] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white cursor-pointer"
                  >
                    <Share2 className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                {socialNotice && (
                  <p className="mt-4 text-xs font-medium text-[#2563EB]">
                    {socialNotice}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
