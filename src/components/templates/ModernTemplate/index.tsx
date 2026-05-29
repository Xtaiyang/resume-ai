'use client';

import React from 'react';
import { ResumeData, MenuSection } from '@/types/resume-types';
import { ResumeTemplate } from '@/types/template';
import { BasicSection, EducationSection } from '../shared/sections';

interface ModernTemplateProps {
  data: ResumeData;
  template: ResumeTemplate;
}

export function ModernTemplate({ data, template }: ModernTemplateProps) {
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
  const fontSize = globalSettings.fontSize || 14;
  const lineHeight = globalSettings.lineHeight === 'loose' ? 1.8 : globalSettings.lineHeight === 'relaxed' ? 1.6 : 1.5;

  const basicSection = visibleSections.find((s) => s.id === 'basic');
  const educationSection = visibleSections.find((s) => s.id === 'education');
  const otherSections = visibleSections.filter((s) => s.id !== 'basic' && s.id !== 'education');

  const renderRightSection = (section: MenuSection) => {
    switch (section.id) {
      case 'experience':
        if (experience.length === 0) return null;
        return (
          <div key={section.id} className="mb-4">
            <h2 className="text-base font-semibold mb-2 pb-1 border-b" style={{ color: themeColor, borderColor: `${themeColor}40` }}>
              {section.icon} {section.title}
            </h2>
            <div className="space-y-3 text-sm" style={{ lineHeight }}>
              {experience.filter((e) => e.visible).map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between font-medium">
                    <span>{exp.company}</span>
                    <span className="text-muted-foreground">{exp.date}</span>
                  </div>
                  <div className="text-muted-foreground">{exp.position}</div>
                  <div className="mt-1 whitespace-pre-wrap">{exp.details}</div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'projects':
        if (projects.length === 0) return null;
        return (
          <div key={section.id} className="mb-4">
            <h2 className="text-base font-semibold mb-2 pb-1 border-b" style={{ color: themeColor, borderColor: `${themeColor}40` }}>
              {section.icon} {section.title}
            </h2>
            <div className="space-y-3 text-sm" style={{ lineHeight }}>
              {projects.filter((p) => p.visible).map((proj) => (
                <div key={proj.id}>
                  <div className="flex justify-between font-medium">
                    <span>{proj.name}</span>
                    <span className="text-muted-foreground">{proj.date}</span>
                  </div>
                  <div className="text-muted-foreground">{proj.role}</div>
                  <div className="mt-1 whitespace-pre-wrap">{proj.description}</div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'skills':
        if (skills.length === 0) return null;
        return (
          <div key={section.id} className="mb-4">
            <h2 className="text-base font-semibold mb-2 pb-1 border-b" style={{ color: themeColor, borderColor: `${themeColor}40` }}>
              {section.icon} {section.title}
            </h2>
            <div className="flex flex-wrap gap-2 text-sm">
              {skills.map((skill) => (
                <span key={skill.id} className="px-2 py-1 rounded text-xs" style={{ backgroundColor: `${themeColor}20`, color: themeColor }}>
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        );
      case 'selfEvaluation':
        if (!selfEvaluation?.content) return null;
        return (
          <div key={section.id} className="mb-4">
            <h2 className="text-base font-semibold mb-2 pb-1 border-b" style={{ color: themeColor, borderColor: `${themeColor}40` }}>
              {section.icon} {section.title}
            </h2>
            <p className="text-sm whitespace-pre-wrap" style={{ lineHeight }}>{selfEvaluation.content}</p>
          </div>
        );
      case 'certificates':
        if (certificates.length === 0) return null;
        return (
          <div key={section.id} className="mb-4">
            <h2 className="text-base font-semibold mb-2 pb-1 border-b" style={{ color: themeColor, borderColor: `${themeColor}40` }}>
              {section.icon} {section.title}
            </h2>
            <div className="space-y-2 text-sm" style={{ lineHeight }}>
              {certificates.filter((c) => c.visible).map((cert) => (
                <div key={cert.id} className="flex justify-between">
                  <span className="font-medium">{cert.name}</span>
                  <span className="text-muted-foreground">{cert.date}</span>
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
            <div key={section.id} className="mb-4">
              <h2 className="text-base font-semibold mb-2 pb-1 border-b" style={{ color: themeColor, borderColor: `${themeColor}40` }}>
                {section.icon} {section.title}
              </h2>
              <div className="space-y-2 text-sm" style={{ lineHeight }}>
                {items.filter((item) => item.visible).map((item) => (
                  <div key={item.id}>
                    <span className="font-medium">{item.title}</span>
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
    <div className="w-full h-full bg-white" style={{ fontSize, lineHeight }}>
      <table className="w-full border-collapse" style={{ height: '297mm', tableLayout: 'fixed' }}>
        <tbody>
          <tr>
            {/* 左侧栏 */}
            <td className="p-4 align-top relative" style={{ width: '35%', backgroundColor: themeColor, color: '#ffffff' }}>
              {basicSection && (
                <BasicSection basic={basicInfo} themeColor="#ffffff" layout={template.basic?.layout} />
              )}
              {educationSection && (
                <div className="mt-6">
                  <h2 className="text-sm font-semibold mb-2 pb-1 border-b" style={{ borderColor: 'rgba(255,255,255,0.3)' }}>
                    🎓 教育
                  </h2>
                  <div className="space-y-2 text-sm" style={{ lineHeight }}>
                    {education.filter((e) => e.visible).map((edu) => (
                      <div key={edu.id}>
                        <div className="font-medium">{edu.school}</div>
                        <div className="text-white/80 text-xs">{edu.major}</div>
                        <div className="text-white/60 text-xs">{edu.startDate} - {edu.endDate}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </td>
            {/* 右侧栏 */}
            <td className="p-4 pt-0 align-top relative" style={{ width: '65%', backgroundColor: colorScheme.background, color: colorScheme.text }}>
              <div className="mt-4">
                {otherSections.map((section) => renderRightSection(section))}
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default ModernTemplate;
