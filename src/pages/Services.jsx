/**
 * Services Page - Upgraded with comprehensive service showcase
 */
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { serviceCategories } from '../utils/mockData';

const Services = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* 🔥 Hero Section - Dark Pastel Theme */}
      <section className="bg-gradient-to-br from-slate-800 via-slate-700 to-slate-600 py-12 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Hire Skilled Workers & Equipment<br />
            <span className="text-slate-300">Manage Everything in One Place</span>
          </h1>
          <p className="text-lg text-slate-200 mb-6 max-w-2xl mx-auto leading-relaxed">
            From hiring to tracking attendance, quality, and payments — WorkHive simplifies your entire project workflow.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/services/work-categories"
              className="px-6 py-3 bg-slate-600 text-white rounded-lg font-semibold hover:bg-slate-500 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex items-center gap-2"
            >
              <span>👷</span> Hire Workers
            </Link>
            <Link
              to="/services/equipment"
              className="px-6 py-3 bg-stone-600 text-white rounded-lg font-semibold hover:bg-stone-500 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex items-center gap-2"
            >
              <span>🔧</span> Rent Equipment
            </Link>
            <Link
              to="/employer-dashboard"
              className="px-6 py-3 bg-zinc-600 text-white rounded-lg font-semibold hover:bg-zinc-500 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex items-center gap-2"
            >
              <span>📊</span> Manage Projects
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-slate-300 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-emerald-400 text-lg">✓</span>
              <span>Verified Workers</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-emerald-400 text-lg">✓</span>
              <span>Real-time Tracking</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-emerald-400 text-lg">✓</span>
              <span>Transparent Pricing</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-emerald-400 text-lg">✓</span>
              <span>Smart Reports</span>
            </div>
          </div>
        </div>
      </section>

      {/* 🧩 Core Services - 4 Pillars - Dark Pastel Theme */}
      <section className="py-20 px-4 bg-slate-50" id="services">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">Complete Project Management Suite</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Everything you need to hire, manage, and pay your workforce — all in one powerful platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Pillar 1: Workforce Hiring */}
            <div className="group bg-gradient-to-br from-slate-200 to-slate-300 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-slate-600 rounded-xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                👷
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Workforce Hiring</h3>
              <ul className="text-slate-600 text-sm space-y-2 mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-slate-500 mt-0.5">•</span>
                  <span>Skilled professionals across trades</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slate-500 mt-0.5">•</span>
                  <span>Verified profiles with ratings</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-slate-500 mt-0.5">•</span>
                  <span>Flexible daily hiring</span>
                </li>
              </ul>
              <button
                onClick={() => navigate('/services/work-categories')}
                className="w-full py-3 bg-slate-600 text-white rounded-lg font-semibold hover:bg-slate-700 transition-colors"
              >
                Browse Workers →
              </button>
            </div>

            {/* Pillar 2: Equipment Rental */}
            <div className="group bg-gradient-to-br from-stone-200 to-stone-300 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-stone-600 rounded-xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                🔧
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Equipment Rental</h3>
              <ul className="text-slate-600 text-sm space-y-2 mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-stone-500 mt-0.5">•</span>
                  <span>Construction & cleaning tools</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-stone-500 mt-0.5">•</span>
                  <span>Daily/weekly rental pricing</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-stone-500 mt-0.5">•</span>
                  <span>Reliable, ready-to-use equipment</span>
                </li>
              </ul>
              <button
                onClick={() => navigate('/services/equipment')}
                className="w-full py-3 bg-stone-600 text-white rounded-lg font-semibold hover:bg-stone-700 transition-colors"
              >
                Explore Equipment →
              </button>
            </div>

            {/* Pillar 3: Project Management (USP) */}
            <div className="group relative bg-gradient-to-br from-zinc-200 to-zinc-300 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-zinc-300">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-zinc-700 text-white text-xs font-bold px-3 py-1 rounded-full">NEW</span>
              </div>
              <div className="w-16 h-16 bg-zinc-600 rounded-xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform mt-2">
                📊
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Project Management</h3>
              <ul className="text-slate-600 text-sm space-y-2 mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-zinc-500 mt-0.5">•</span>
                  <span>Track attendance & work progress</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-zinc-500 mt-0.5">•</span>
                  <span>Daily reports & insights</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-zinc-500 mt-0.5">•</span>
                  <span>Worker performance ratings</span>
                </li>
              </ul>
              <button
                onClick={() => navigate('/employer-dashboard')}
                className="w-full py-3 bg-zinc-600 text-white rounded-lg font-semibold hover:bg-zinc-700 transition-colors"
              >
                View Dashboard →
              </button>
            </div>

            {/* Pillar 4: Payment Tracking (NEW) */}
            <div className="group relative bg-gradient-to-br from-neutral-200 to-neutral-300 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-neutral-300">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-neutral-700 text-white text-xs font-bold px-3 py-1 rounded-full">NEW</span>
              </div>
              <div className="w-16 h-16 bg-neutral-600 rounded-xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform mt-2">
                💰
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Payment & Cost Tracking</h3>
              <ul className="text-slate-600 text-sm space-y-2 mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-neutral-500 mt-0.5">•</span>
                  <span>Auto cost calculation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-neutral-500 mt-0.5">•</span>
                  <span>Attendance-based payments</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-neutral-500 mt-0.5">•</span>
                  <span>Transparent billing system</span>
                </li>
              </ul>
              <button
                onClick={() => navigate('/employer-dashboard')}
                className="w-full py-3 bg-neutral-600 text-white rounded-lg font-semibold hover:bg-neutral-700 transition-colors"
              >
                View Pricing →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ⚡ How It Works Section - Dark Pastel Theme */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-100 to-slate-200">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">How It Works</h2>
            <p className="text-xl text-slate-600">Four simple steps to manage your entire project</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="relative">
              <div className="bg-slate-50 rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow border border-slate-200">
                <div className="w-20 h-20 bg-slate-300 rounded-full flex items-center justify-center text-4xl mb-6 mx-auto">
                  1️⃣
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">Select Workers & Equipment</h3>
                <p className="text-slate-600 text-sm">
                  Browse categories and choose skilled professionals and equipment for your project
                </p>
              </div>
              <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-3xl text-slate-400">→</div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="bg-slate-50 rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow border border-slate-200">
                <div className="w-20 h-20 bg-stone-300 rounded-full flex items-center justify-center text-4xl mb-6 mx-auto">
                  2️⃣
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">Create Your Project</h3>
                <p className="text-slate-600 text-sm">
                  Set project duration, add worker requirements, and get instant cost estimates
                </p>
              </div>
              <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-3xl text-slate-400">→</div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="bg-slate-50 rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow border border-slate-200">
                <div className="w-20 h-20 bg-zinc-300 rounded-full flex items-center justify-center text-4xl mb-6 mx-auto">
                  3️⃣
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">Track Attendance & Work</h3>
                <p className="text-slate-600 text-sm">
                  Daily attendance marking, progress tracking, and real-time updates
                </p>
              </div>
              <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-3xl text-slate-400">→</div>
            </div>

            {/* Step 4 */}
            <div className="relative">
              <div className="bg-slate-50 rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow border border-slate-200">
                <div className="w-20 h-20 bg-neutral-300 rounded-full flex items-center justify-center text-4xl mb-6 mx-auto">
                  4️⃣
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">Review & Pay</h3>
                <p className="text-slate-600 text-sm">
                  Auto-generated reports, performance ratings, and transparent payments
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🌟 Why Choose WorkHive - Dark Pastel Theme */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">Why Choose WorkHive?</h2>
            <p className="text-xl text-slate-600">The smarter way to manage your workforce</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '✅', title: 'Verified Skilled Workers', desc: 'Every worker is vetted and rated by previous employers' },
              { icon: '⏰', title: 'Real-time Attendance', desc: 'Track who showed up, when, and for how long' },
              { icon: '📊', title: 'Smart Project Reports', desc: 'Auto-generated daily and weekly progress reports' },
              { icon: '💵', title: 'Transparent Pricing', desc: 'No hidden fees. Pay exactly for work done' },
              { icon: '🏗️', title: 'Multi-Category Support', desc: 'Construction, cleaning, maintenance — all covered' },
              { icon: '📱', title: 'Mobile-Friendly', desc: 'Manage projects from anywhere, on any device' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-4 p-6 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors border border-slate-200">
                <span className="text-3xl">{item.icon}</span>
                <div>
                  <h3 className="font-bold text-slate-800 mb-1">{item.title}</h3>
                  <p className="text-slate-600 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 📊 Live Features Showcase - Dark Pastel Theme */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-100 via-slate-50 to-stone-100">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">Powerful Features You Won't Find Elsewhere</h2>
            <p className="text-xl text-slate-600">This is where WorkHive stands out from the competition</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '📅', title: 'Daily Report Sheets', desc: 'Generate comprehensive daily reports with attendance, progress, and issues' },
              { icon: '⭐', title: 'Worker Rating System', desc: 'Multi-dimensional ratings: Quality, Punctuality, Behavior, Skill Level' },
              { icon: '📸', title: 'Work Proof Uploads', desc: 'Before/after photo uploads for quality verification' },
              { icon: '⏱️', title: 'Attendance Tracking', desc: 'Present, Late, Absent, Leave, Half-day — all tracked' },
              { icon: '📂', title: 'Category-Based Grouping', desc: 'Organize workers by trade for easy management' },
              { icon: '🔔', title: 'Issue Reporting', desc: 'Report delays, bad work, or misconduct with automatic deductions' },
              { icon: '💳', title: 'Smart Payments', desc: 'Auto-calculate pay based on attendance and performance' },
              { icon: '📈', title: 'Progress Timeline', desc: 'Visual timeline of daily project events and milestones' },
              { icon: '🔄', title: 'Quick Rehire', desc: 'Rehire your best workers from previous projects with one click' },
            ].map((feature, idx) => (
              <div key={idx} className="bg-slate-50 rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-200">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{feature.title}</h3>
                <p className="text-slate-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🏗️ Use Case Section - Dark Pastel Theme */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">Perfect For Every Project Type</h2>
            <p className="text-xl text-slate-600">Whatever your project, WorkHive has you covered</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Construction Projects */}
            <div className="bg-gradient-to-br from-slate-600 to-slate-700 rounded-2xl p-8 text-white">
              <div className="text-5xl mb-6">🏗️</div>
              <h3 className="text-2xl font-bold mb-4">Construction Projects</h3>
              <ul className="space-y-3 text-slate-200">
                <li className="flex items-center gap-2"><span className="text-slate-400">•</span><span>Hire multiple workers at once</span></li>
                <li className="flex items-center gap-2"><span className="text-slate-400">•</span><span>Rent heavy equipment easily</span></li>
                <li className="flex items-center gap-2"><span className="text-slate-400">•</span><span>Track daily site progress</span></li>
                <li className="flex items-center gap-2"><span className="text-slate-400">•</span><span>Manage contractor payments</span></li>
              </ul>
            </div>

            {/* Home Renovation */}
            <div className="bg-gradient-to-br from-stone-600 to-stone-700 rounded-2xl p-8 text-white">
              <div className="text-5xl mb-6">🏠</div>
              <h3 className="text-2xl font-bold mb-4">Home Renovation</h3>
              <ul className="space-y-3 text-stone-200">
                <li className="flex items-center gap-2"><span className="text-stone-400">•</span><span>Find electricians & plumbers</span></li>
                <li className="flex items-center gap-2"><span className="text-stone-400">•</span><span>Hire cleaners & painters</span></li>
                <li className="flex items-center gap-2"><span className="text-stone-400">•</span><span>Track renovation progress</span></li>
                <li className="flex items-center gap-2"><span className="text-stone-400">•</span><span>Verified home service pros</span></li>
              </ul>
            </div>

            {/* Cleaning Services */}
            <div className="bg-gradient-to-br from-zinc-600 to-zinc-700 rounded-2xl p-8 text-white">
              <div className="text-5xl mb-6">🧹</div>
              <h3 className="text-2xl font-bold mb-4">Cleaning Services</h3>
              <ul className="space-y-3 text-zinc-200">
                <li className="flex items-center gap-2"><span className="text-zinc-400">•</span><span>Manage recurring workforce</span></li>
                <li className="flex items-center gap-2"><span className="text-zinc-400">•</span><span>Track daily cleaning tasks</span></li>
                <li className="flex items-center gap-2"><span className="text-zinc-400">•</span><span>Quality check with photos</span></li>
                <li className="flex items-center gap-2"><span className="text-zinc-400">•</span><span>Automated monthly billing</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 💬 Testimonials - Dark Pastel Theme */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-100 to-slate-200">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-slate-600">Trusted by contractors and businesses across India</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "Managing 10+ workers became easy with WorkHive dashboard. I can track everything in one place!",
                author: "Ramesh Kumar",
                role: "Construction Contractor",
                location: "Kerala"
              },
              {
                quote: "The attendance tracking feature saved me hours every week. No more paper registers!",
                author: "Priya Sharma",
                role: "Facility Manager",
                location: "Mumbai"
              },
              {
                quote: "Auto-generated reports helped me win more contracts. Clients love the transparency.",
                author: "Ahmad Khan",
                role: "Renovation Expert",
                location: "Bangalore"
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-slate-50 rounded-2xl p-8 shadow-lg border border-slate-200">
                <div className="text-4xl text-slate-400 mb-4">"</div>
                <p className="text-slate-700 mb-6 leading-relaxed">{testimonial.quote}</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-300 rounded-full flex items-center justify-center text-xl">👤</div>
                  <div>
                    <p className="font-bold text-slate-800">{testimonial.author}</p>
                    <p className="text-sm text-slate-500">{testimonial.role}, {testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 📞 Strong CTA Section - Dark Pastel Theme (FIXED VISIBILITY) */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-800 to-slate-900">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Stop Managing Workers on WhatsApp & Paper
          </h2>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Join thousands of contractors who streamlined their projects with WorkHive's all-in-one platform
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/employer-dashboard"
              className="px-10 py-5 bg-slate-600 text-white rounded-xl font-bold text-lg hover:bg-slate-500 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
            >
              🚀 Start Your Project
            </Link>
            <Link
              to="/contact"
              className="px-10 py-5 bg-white text-slate-800 rounded-xl font-bold text-lg hover:bg-slate-100 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
            >
              📞 Contact Us
            </Link>
          </div>

          <p className="text-slate-400 mt-8 text-sm">
            Free to get started • No credit card required • Cancel anytime
          </p>
        </div>
      </section>
    </div>
  );
};

export default Services;
