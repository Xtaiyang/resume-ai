'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useResumeStore } from '@/store/useResumeStore';
import { cn } from '@/lib/utils';
import BasicPanel from './basic/BasicPanel';
import EducationPanel from './education/EducationPanel';
import ProjectPanel from './project/ProjectPanel';
import ExperiencePanel from './experience/ExperiencePanel';
import SkillsPanel from './skills/SkillsPanel';
import CustomPanel from './custom/CustomPanel';
import SelfEvaluationPanel from './self-evaluation/SelfEvaluationPanel';
import CertificatesPanel from './certificates/CertificatesPanel';

export function EditPanel() {
  const { activeResume, updateMenuSections } = useResumeStore();
  if (!activeResume) return null;

  const { activeSection = '', menuSections = [] } = activeResume;

  const renderFields = () => {
    switch (activeSection) {
      case 'basic':
        return <BasicPanel />;
      case 'education':
        return <EducationPanel />;
      case 'experience':
        return <ExperiencePanel />;
      case 'projects':
        return <ProjectPanel />;
      case 'skills':
        return <SkillsPanel />;
      case 'selfEvaluation':
        return <SelfEvaluationPanel />;
      case 'certificates':
        return <CertificatesPanel />;
      default:
        if (activeSection.startsWith('custom')) {
          return <CustomPanel sectionId={activeSection} />;
        }
        return <BasicPanel />;
    }
  };

  return (
    <motion.div
      className={cn(
        'w-full h-full border-r overflow-y-auto',
        'bg-background border-border'
      )}
    >
      <div className="p-4">
        <motion.div
          className={cn(
            'mb-4 p-4 rounded-lg border',
            'bg-card border-border'
          )}
        >
          <div className="flex items-center gap-2">
            <span className="text-lg">
              {menuSections?.find((s) => s.id === activeSection)?.icon}
            </span>
            <input
              className={cn(
                'flex-1 text-lg font-medium text-primary border-black bg-transparent outline-none pb-1 text-primary'
              )}
              type="text"
              value={menuSections?.find((s) => s.id === activeSection)?.title || ''}
              onChange={(e) => {
                const newMenuSections = menuSections.map((s) => {
                  if (s.id === activeSection) {
                    return { ...s, title: e.target.value };
                  }
                  return s;
                });
                updateMenuSections(newMenuSections);
              }}
            />
          </div>
        </motion.div>

        {renderFields()}
      </div>
    </motion.div>
  );
}
