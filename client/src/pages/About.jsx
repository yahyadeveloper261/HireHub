import React from "react";

export default function About() {
  return (
    <div className="min-h-screen overflow-hidden bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 px-4 py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-200 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            Get to Know Us
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            About <span className="text-blue-300">HireHub</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-blue-100/80 sm:text-base lg:text-lg">
            Connecting talented people with great opportunities. Helping job
            seekers build their future and employers find the right talent.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-blue-100">
              Career Opportunities
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-blue-100">
              Easy Hiring
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-blue-100">
              Better Connections
            </span>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-1 w-8 rounded-full bg-blue-600" />
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Our Story
              </span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Who We Are
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-600 sm:text-base">
              HireHub is a job portal that connects job seekers with employers.
              Our platform makes finding jobs and hiring talented people easier
              through a simple and user-friendly experience.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-600 sm:text-base">
              We aim to bring opportunities and talent together in one place,
              making the recruitment journey more convenient for everyone.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-blue-200 to-indigo-200 opacity-60 blur-xl" />

            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 p-8 text-white shadow-xl sm:p-10">
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-3xl">
                💼
              </div>

              <h3 className="text-2xl font-extrabold sm:text-3xl">
                Opportunities for Everyone
              </h3>

              <p className="mt-4 text-sm leading-7 text-blue-100/80">
                A platform designed to make job searching, applying and hiring
                easier through one simple experience.
              </p>

              <div className="mt-8 flex items-center gap-3 border-t border-white/15 pt-6">
                <span className="text-2xl text-green-400">✓</span>
                <span className="text-sm font-semibold text-blue-100">
                  Connecting talent with opportunities
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="px-4 pb-14 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-950 p-8 text-white shadow-xl sm:p-12">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-300/20 blur-3xl" />

          <div className="relative grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-200">
                What Drives Us
              </span>

              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                Our Mission
              </h2>

              <p className="mt-4 max-w-3xl text-sm leading-8 text-blue-100/90 sm:text-base">
                Our mission is to make job searching and recruitment simple,
                accessible, and efficient for everyone.
              </p>
            </div>

            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-4xl">
              🎯
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Our Services
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              What We Offer
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-500 sm:text-base">
              Everything you need to make your job search and hiring journey
              easier.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Job Search",
                description:
                  "Explore job opportunities that match your skills.",
                icon: "🔍",
              },
              {
                title: "Job Posting",
                description: "Employers can easily post and manage jobs.",
                icon: "💼",
              },
              {
                title: "Online Applications",
                description: "Apply for jobs with your resume online.",
                icon: "📄",
              },
              {
                title: "Track Applications",
                description: "Keep track of your application status.",
                icon: "📊",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:bg-white hover:shadow-xl hover:shadow-blue-900/5"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-100 text-3xl transition duration-300 group-hover:scale-110">
                  {item.icon}
                </div>

                <h3 className="mt-5 text-lg font-extrabold text-slate-900 transition group-hover:text-blue-700">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              The HireHub Difference
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Why Choose HireHub?
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              We focus on making the recruitment experience simple, convenient
              and accessible.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {[
              {
                title: "Easy to Use",
                description: "A simple and user-friendly platform.",
                icon: "✨",
              },
              {
                title: "Responsive Design",
                description: "Access HireHub from mobile, tablet, or desktop.",
                icon: "📱",
              },
              {
                title: "Better Opportunities",
                description:
                  "Discover jobs according to your interests and skills.",
                icon: "🚀",
              },
              {
                title: "Easy Hiring",
                description:
                  "Manage job listings and applications in one place.",
                icon: "🤝",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="group flex items-start gap-5 rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-900/5 sm:p-7"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-2xl transition group-hover:bg-blue-100">
                  {item.icon}
                </div>

                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 transition group-hover:text-blue-700">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-3xl bg-gradient-to-br from-blue-700 to-indigo-950 px-6 py-12 text-center text-white sm:px-10 sm:py-14">
          <h2 className="text-2xl font-extrabold sm:text-3xl">
            Your Next Opportunity Starts Here
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-blue-100/80">
            Discover opportunities, connect with employers and take the next
            step in your career journey.
          </p>
        </div>
      </section>
    </div>
  );
}
