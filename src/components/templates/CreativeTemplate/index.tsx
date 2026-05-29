'use client';

import React from 'react';
import { ResumeData, MenuSection } from '@/types/resume-types';
import { ResumeTemplate } from '@/types/template';
import {
  BasicSection,
  EducationSection,
  ExperienceSection,
  ProjectSection,
  SkillSection,
  SelfEvaluationSection,
  CertificatesSection,
  CustomSection,
} from '../shared/sections';

interface CreativeTemplateProps {
  data: ResumeData;
  template: ResumeTemplate;
}

export function CreativeTemplate({ data, template }: CreativeTemplateProps) {
  const { colorScheme } = template;
  const {
    basicInfo,
    education,
    experience,
    projects,
    skills,
    menuSections = [],
    globalSettings = {},
    selfEvaluation,
    certificates = [],
    customData = {},
  } = data;

  const visibleSections = menuSections.filter((s) => s.enabled).sort((a, b) => a.order - b.order);
  const themeColor = globalSettings.themeColor || colorScheme.primary;
  const secondaryColor = colorScheme.secondary;
  const fontSize = globalSettings.fontSize || 14;
  const lineHeight = globalSettings.lineHeight === 'loose' ? 1.8 : globalSettings.lineHeight === 'relaxed' ? 1.6 : 1.5;

  const titleClassName = 'flex items-center gap-2';
  const titleStyle = { borderColor: `${themeColor}50` };

  const renderSection = (section: MenuSection) => {
    switch (section.id) {
      case 'basic':
        return (
          <div key={section.id} className="text-center mb-6">
            <h1
              className="text-3xl font-bold mb-3 bg-gradient-to-r"
              style={{ backgroundImage: `linear-gradient(to right, ${themeColor}, ${secondaryColor})` }}
            >
              {basicInfo.name || '姓名'}
            </h1>
            <p className="text-lg mb-3" style={{ color: secondaryColor }}>{basicInfo.position}</p>
            <div className="text-sm space-x-3 flex flex-wrap justify-center gap-x-4 gap-y-1">
              {basicInfo.phone && <span>{basicInfo.phone}</span>}
              {basicInfo.email && <span>{basicInfo.email}</span>}
              {basicInfo.location && <span>{basicInfo.location}</span>}
            </div>
          </div>
        );
      case 'education':
        if (education.length === 0) return null;
        return (
          <div key={section.id} className="mb-5">
            <h2 className={`text-lg font-bold mb-3 ${titleClassName}`} style={{ color: themeColor }}>
              <span className="w-8 h-1 rounded" style={{ backgroundColor: themeColor }} />
              {section.icon} {section.title}
            </h2>
            <div className="space-y-3 text-sm" style={{ lineHeight }}>
              {education.filter((e) => e.visible).map((edu) => (
                <div key={edu.id} className="relative pl-4 border-l-2 border-dashed" style={{ borderColor: `${themeColor}50` }}>
                  <div className="font-semibold">{edu.school}</div>
                  <div style={{ color: secondaryColor }}>{edu.major} | {edu.degree}</div>
                  <div className="text-xs text-muted-foreground">{edu.startDate} - {edu.endDate}</div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'experience':
        if (experience.length === 0) return null;
        return (
          <div key={section.id} className="mb-5">
            <h2 className={`text-lg font-bold mb-3 ${titleClassName}`} style={{ color: themeColor }}>
              <span className="w-8 h-1 rounded" style={{ backgroundColor: themeColor }} />
              {section.icon} {section.title}
            </h2>
            <div className="space-y-4 text-sm" style={{ lineHeight }}>
              {experience.filter((e) => e.visible).map((exp, idx) => (
                <div key={exp.id} className="relative">
                  <div className="absolute -left-4 top-1 w-3 h-3 rounded-full" style={{ backgroundColor: themeColor }} />
                  <div className="font-semibold">{exp.company}</div>
                  <div className="flex justify-between">
                    <span style={{ color: secondaryColor }}>{exp.position}</span>
                    <span className="text-xs text-muted-foreground">{exp.date}</span>
                  </div>
                  <div className="mt-1 whitespace-pre-wrap">{exp.details}</div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'projects':
        if (projects.length === 0) return null;
        return (
          <div key={section.id} className="mb-5">
            <h2 className={`text-lg font-bold mb-3 ${titleClassName}`} style={{ color: themeColor }}>
              <span className="w-8 h-1 rounded" style={{ backgroundColor: themeColor }} />
              {section.icon} {section.title}
            </h2>
            <div className="space-y-4 text-sm" style={{ lineHeight }}>
              {projects.filter((p) => p.visible).map((proj) => (
                <div key={proj.id} className="relative">
                  <div className="absolute -left-4 top-1 w-3 h-3 rounded-full" style={{ backgroundColor: secondaryColor }} />
                  <div className="font-semibold">{proj.name}</div>
                  <div className="flex justify-between">
                    <span style={{ color: secondaryColor }}>{proj.role}</span>
                    <span className="text-xs text-muted-foreground">{proj.date}</span>
                  </div>
                  <div className="mt-1 whitespace-pre-wrap">{proj.description}</div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'skills':
        if (skills.length === 0) return null;
        return (
          <div key={section.id} className="mb-5">
            <h2 className={`text-lg font-bold mb-3 ${titleClassName}`} style={{ color: themeColor }}>
              <span className="w-8 h-1 rounded" style={{ backgroundColor: themeColor }} />
              {section.icon} {section.title}
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, idx) => (
                <span
                  key={skill.id}
                  className="px-3 py-1 rounded-full text-sm"
                  style={{
                    background: `linear-gradient(135deg, ${themeColor}20, ${secondaryColor}20)`,
                    color: idx % 2 === 0 ? themeColor : secondaryColor,
                  }}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        );
      case 'selfEvaluation':
        if (!selfEvaluation?.content) return null;
        return (
          <div key={section.id} className="mb-5">
            <h2 className={`text-lg font-bold mb-3 ${titleClassName}`} style={{ color: themeColor }}>
              <span className="w-8 h-1 rounded" style={{ backgroundColor: themeColor }} />
              {section.icon} {section.title}
            </h2>
            <p className="text-sm whitespace-pre-wrap italic" style={{ lineHeight, color: secondaryColor }}>
              "{selfEvaluation.content}"
            </p>
          </div>
        );
      case 'certificates':
        if (certificates.length === 0) return null;
        return (
          <div key={section.id} className="mb-5">
            <h2 className={`text-lg font-bold mb-3 ${titleClassName}`} style={{ color: themeColor }}>
              <span className="w-8 h-1 rounded" style={{ backgroundColor: themeColor }} />
              {section.icon} {section.title}
            </h2>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {certificates.filter((c) => c.visible).map((cert) => (
                <div key={cert.id} className="flex items-center gap-2">
                  <span style={{ color: themeColor }}>✦</span>
                  <span>{cert.name}</span>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        if (section.id.startsWith('custom') && customData[section.id]) {
          const items = customData[section.id];
          if (items.length === 0) return null;
          return (
            <div key={section.id} className="mb-5">
              <h2 className={`text-lg font-bold mb-3 ${titleClassName}`} style={{ color: themeColor }}>
                <span className="w-8 h-1 rounded" style={{ backgroundColor: themeColor }} />
                {section.icon} {section.title}
              </h2>
              <div className="space-y-2 text-sm" style={{ lineHeight }}>
                {items.filter((item) => item.visible).map((item) => (
                  <div key={item.id}>
                    <span className="font-semibold">{item.title}</span>
                    <p className="whitespace-pre-wrap">{item.content}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        }
        return null;
    }
  };

  return (
    <div className="w-full h-full p-8" style={{ backgroundColor: colorScheme.background, color: colorScheme.text, fontSize, lineHeight }}>
      {visibleSections.map((section) => renderSection(section))}
    </div>
  );
}

export default CreativeTemplate;
