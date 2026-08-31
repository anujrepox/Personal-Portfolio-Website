import React from 'react';
import { ExperienceItem, EducationItem } from '../types.js';
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle2, Award } from 'lucide-react';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
  education: EducationItem[];
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  experience,
  education
}) => {
  return (
    <section id="experience" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-left border-b border-slate-800 pb-6 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono text-indigo-400 bg-indigo-950/60 border border-indigo-800/50">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Progression</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight">
            Work Experience & Education
          </h2>
          <p className="text-slate-400 text-sm max-w-2xl">
            Track record of designing scalable cloud architectures, optimizing SQL database engines, and mentoring engineering teams.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-8 text-left">
          <div className="relative border-l-2 border-slate-800 pl-6 sm:pl-8 ml-3 space-y-10">
            {experience.map((exp) => (
              <div key={exp.id} className="relative group">
                {/* Timeline Dot */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-indigo-600 border-4 border-slate-950 shadow-md group-hover:scale-125 transition-transform" />

                <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 space-y-4 transition-colors">
                  {/* Top Meta */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-white font-display">
                        {exp.role}
                      </h3>
                      <div className="text-sm font-medium text-indigo-400 flex items-center gap-2">
                        <span>{exp.company}</span>
                        <span className="text-slate-600">•</span>
                        <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                          <MapPin className="w-3 h-3" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 font-mono text-xs text-slate-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 self-start sm:self-auto">
                      <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Bullet Achievements */}
                  <div className="space-y-2 pt-1">
                    {exp.achievements.map((ach, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{ach}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Used */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {exp.techUsed.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-950 border border-slate-800 text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        {education.length > 0 && (
          <div className="pt-6 text-left space-y-6">
            <div className="flex items-center gap-2 text-slate-300 font-semibold text-lg">
              <GraduationCap className="w-5 h-5 text-indigo-400" />
              <span>Education & Credentials</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {education.map((edu) => (
                <div key={edu.id} className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-base font-bold text-white">{edu.degree}</h4>
                      <p className="text-xs text-indigo-400 font-medium">{edu.institution} • {edu.location}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 font-mono text-xs text-slate-400">
                      {edu.period}
                    </span>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    {edu.highlights.map((h, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                        <Award className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
