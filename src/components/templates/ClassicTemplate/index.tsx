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

interface ClassicTemplateProps {
  data: ResumeData;
  template: ResumeTemplate;
}

export function ClassicTemplate({ data, template }: ClassicTemplateProps) {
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

  const titleStyle = { borderColor: themeColor };

  const renderSection = (section: MenuSection) => {
    switch (section.id) {
      case 'basic':
        return <BasicSection key={section.id} basic={basicInfo} themeColor={themeColor} layout={template.basic?.layout} />;
      case 'education':
        return <EducationSection key={section.id} education={education} themeColor={themeColor} lineHeight={lineHeight} titleStyle={titleStyle} />;
      case 'experience':
        return <ExperienceSection key={section.id} experiences={experience} themeColor={themeColor} lineHeight={lineHeight} titleStyle={titleStyle} />;
      case 'projects':
        return <ProjectSection key={section.id} projects={projects} themeColor={themeColor} lineHeight={lineHeight} titleStyle={titleStyle} />;
      case 'skills':
        return <SkillSection key={section.id} skills={skills} themeColor={themeColor} titleStyle={titleStyle} />;
      case 'selfEvaluation':
        return <SelfEvaluationSection key={section.id} selfEvaluation={selfEvaluation} themeColor={themeColor} lineHeight={lineHeight} titleStyle={titleStyle} />;
      case 'certificates':
        return <CertificatesSection key={section.id} certificates={certificates} themeColor={themeColor} lineHeight={lineHeight} titleStyle={titleStyle} />;
      default:
        if (section.id.startsWith('custom') && customData[section.id]) {
          const items = customData[section.id];
          return <CustomSection key={section.id} section={section} items={items} themeColor={themeColor} lineHeight={lineHeight} titleStyle={titleStyle} />;
        }
        return null;
    }
  };

  return (
    <div className="w-full h-full p-8 bg-white" style={{ fontSize, lineHeight, color: colorScheme.text }}>
      {visibleSections.map((section) => renderSection(section))}
    </div>
  );
}

export default ClassicTemplate;
