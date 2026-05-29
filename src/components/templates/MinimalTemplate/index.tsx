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

interface MinimalTemplateProps {
  data: ResumeData;
  template: ResumeTemplate;
}

export function MinimalTemplate({ data, template }: MinimalTemplateProps) {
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
  const themeColor = globalSettings.themeColor || '#000000';
  const fontSize = globalSettings.fontSize || 14;
  const lineHeight = globalSettings.lineHeight === 'loose' ? 2 : globalSettings.lineHeight === 'relaxed' ? 1.75 : 1.6;

  const titleClassName = 'text-xs font-semibold tracking-widest uppercase';
  const titleStyle = { color: themeColor };

  const renderSection = (section: MenuSection) => {
    switch (section.id) {
      case 'basic':
        return (
          <div key={section.id} className="mb-8">
            <h1 className="text-3xl font-light tracking-wide mb-2" style={{ color: themeColor }}>
              {basicInfo.name || '姓名'}
            </h1>
            <p className="text-sm tracking-wider uppercase" style={{ color: `${themeColor}99` }}>
              {basicInfo.position}
            </p>
            <div className="mt-4 text-xs tracking-wide space-y-1" style={{ color: `${themeColor}80` }}>
              {basicInfo.phone && <div>{basicInfo.phone}</div>}
              {basicInfo.email && <div>{basicInfo.email}</div>}
              {basicInfo.location && <div>{basicInfo.location}</div>}
            </div>
          </div>
        );
      case 'education':
        return (
          <div key={section.id} className="mb-6">
            <h2 className={`${titleClassName} mb-4`} style={titleStyle}>{section.title}</h2>
            <div className="space-y-4 text-sm" style={{ lineHeight }}>
              {education.filter((e) => e.visible).map((edu) => (
                <div key={edu.id} className="grid grid-cols-[1fr_auto] gap-2">
                  <div>
                    <div className="font-medium">{edu.school}</div>
                    <div className="text-xs" style={{ color: `${themeColor}80` }}>{edu.major}</div>
                  </div>
                  <div className="text-xs text-right" style={{ color: `${themeColor}60` }}>
                    {edu.startDate}<br />{edu.endDate}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'experience':
        return (
          <div key={section.id} className="mb-6">
            <h2 className={`${titleClassName} mb-4`} style={titleStyle}>{section.title}</h2>
            <div className="space-y-4 text-sm" style={{ lineHeight }}>
              {experience.filter((e) => e.visible).map((exp) => (
                <div key={exp.id} className="grid grid-cols-[1fr_auto] gap-2">
                  <div>
                    <div className="font-medium">{exp.company}</div>
                    <div className="text-xs" style={{ color: `${themeColor}80` }}>{exp.position}</div>
                  </div>
                  <div className="text-xs text-right whitespace-nowrap" style={{ color: `${themeColor}60` }}>
                    {exp.date}
                  </div>
                  <div className="col-span-2 mt-1" style={{ color: `${themeColor}90` }}>
                    {exp.details}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'projects':
        return (
          <div key={section.id} className="mb-6">
            <h2 className={`${titleClassName} mb-4`} style={titleStyle}>{section.title}</h2>
            <div className="space-y-4 text-sm" style={{ lineHeight }}>
              {projects.filter((p) => p.visible).map((proj) => (
                <div key={proj.id} className="grid grid-cols-[1fr_auto] gap-2">
                  <div>
                    <div className="font-medium">{proj.name}</div>
                    <div className="text-xs" style={{ color: `${themeColor}80` }}>{proj.role}</div>
                  </div>
                  <div className="text-xs text-right whitespace-nowrap" style={{ color: `${themeColor}60` }}>
                    {proj.date}
                  </div>
                  <div className="col-span-2 mt-1" style={{ color: `${themeColor}90` }}>
                    {proj.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'skills':
        return (
          <div key={section.id} className="mb-6">
            <h2 className={`${titleClassName} mb-4`} style={titleStyle}>{section.title}</h2>
            <div className="text-sm space-y-1" style={{ lineHeight }}>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                {skills.map((skill) => (
                  <span key={skill.id} className="text-xs" style={{ color: `${themeColor}90` }}>
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );
      case 'selfEvaluation':
        if (!selfEvaluation?.content) return null;
        return (
          <div key={section.id} className="mb-6">
            <h2 className={`${titleClassName} mb-4`} style={titleStyle}>{section.title}</h2>
            <p className="text-sm leading-relaxed" style={{ color: `${themeColor}80`, lineHeight }}>
              {selfEvaluation.content}
            </p>
          </div>
        );
      case 'certificates':
        return (
          <div key={section.id} className="mb-6">
            <h2 className={`${titleClassName} mb-4`} style={titleStyle}>{section.title}</h2>
            <div className="space-y-2 text-sm">
              {certificates.filter((c) => c.visible).map((cert) => (
                <div key={cert.id} className="flex justify-between text-xs">
                  <span>{cert.name}</span>
                  <span style={{ color: `${themeColor}60` }}>{cert.date}</span>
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
            <div key={section.id} className="mb-6">
              <h2 className={`${titleClassName} mb-4`} style={titleStyle}>{section.title}</h2>
              <div className="space-y-2 text-sm" style={{ lineHeight }}>
                {items.filter((item) => item.visible).map((item) => (
                  <div key={item.id}>
                    <span className="font-medium">{item.title}</span>
                    <p className="text-xs mt-1" style={{ color: `${themeColor}80` }}>{item.content}</p>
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
    <div className="w-full h-full p-12 bg-white" style={{ fontFamily: 'system-ui, sans-serif', fontSize, lineHeight, color: colorScheme.text }}>
      {visibleSections.map((section) => renderSection(section))}
    </div>
  );
}

export default MinimalTemplate;
