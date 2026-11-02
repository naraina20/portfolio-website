import { GraduationCap, Award, BookOpen } from "lucide-react";

export default function EducationSection() {
  const educationItems = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Mangalayatan University",
      status: "Currently Pursuing (Distance Learning Mode)",
      focus: "Advanced Computational Theory, Distributed Systems & Artificial Intelligence",
      badge: "In Progress",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Completed",
      status: "Graduated",
      focus: "Computer Science Foundations, Relational Databases, Operating Systems & Object-Oriented Design",
      badge: "Completed",
    },
  ];

  return (
    <section id="education" className="py-24 border-b border-[#E8E2D5] bg-[#FAF7F2]/80 backdrop-blur-sm relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-300 bg-amber-50 text-amber-900 text-xs font-semibold mb-3">
            <GraduationCap className="w-3.5 h-3.5 text-amber-600" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1C1917] tracking-tight">
            Education &amp; Academic Foundation
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-600 font-normal">
            Continuous technical refinement combining formal academic degrees with relentless real-world production engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {educationItems.map((item) => (
            <div
              key={item.degree}
              className="rounded-3xl border border-[#E8E2D5] bg-white/90 backdrop-blur-md p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded-xl bg-amber-50 text-amber-700">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      item.badge === "In Progress"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#1C1917]">
                  {item.degree}
                </h3>
                <p className="text-sm font-semibold text-amber-800 mt-1">
                  {item.institution}
                </p>
                <p className="text-xs text-stone-500 mt-0.5">
                  {item.status}
                </p>

                <p className="mt-4 text-xs sm:text-sm text-stone-600 leading-relaxed pt-3 border-t border-stone-100">
                  {item.focus}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-400">
                <span className="flex items-center gap-1.5 text-stone-600 font-medium">
                  <Award className="w-3.5 h-3.5 text-amber-600" />
                  Formal Degree
                </span>
                <span className="font-mono text-stone-500">Accredited</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

