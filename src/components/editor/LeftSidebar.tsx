'use client';

import React, { useRef, useCallback } from 'react';
import {
  User,
  GraduationCap,
  Briefcase,
  FolderOpen,
  Wrench,
  MessageSquare,
  Award,
  Plus,
  ChevronDown,
  GripVertical,
  Eye,
  EyeOff,
  Settings,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import { useResumeStore } from '@/store/useResumeStore';
import { MenuSection } from '@/types/resume-types';
import BasicPanel from './basic/BasicPanel';
import EducationPanel from './education/EducationPanel';
import ExperiencePanel from './experience/ExperiencePanel';
import ProjectPanel from './project/ProjectPanel';
import SkillsPanel from './skills/SkillsPanel';
import SelfEvaluationPanel from './self-evaluation/SelfEvaluationPanel';
import CertificatesPanel from './certificates/CertificatesPanel';
import CustomPanel from './custom/CustomPanel';

const SECTION_ICONS: Record<string, React.ReactNode> = {
  basic: <User className="w-4 h-4" />,
  education: <GraduationCap className="w-4 h-4" />,
  experience: <Briefcase className="w-4 h-4" />,
  projects: <FolderOpen className="w-4 h-4" />,
  skills: <Wrench className="w-4 h-4" />,
  selfEvaluation: <MessageSquare className="w-4 h-4" />,
  certificates: <Award className="w-4 h-4" />,
};

function getSectionComponent(sectionId: string) {
  switch (sectionId) {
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
      if (sectionId.startsWith('custom')) {
        return <CustomPanel sectionId={sectionId} />;
      }
      return null;
  }
}

function SectionAccordionItem({ section }: { section: MenuSection }) {
  const { activeResume, setActiveSection, toggleSectionVisibility, menuSections } = useResumeStore();
  const isActive = activeResume?.activeSection === section.id;
  const isHidden = !section.enabled;

  return (
    <AccordionItem
      value={section.id}
      id={`sidebar-${section.id}`}
      className={cn(
        'border-0',
        isHidden && 'opacity-50'
      )}
    >
      <div className="flex items-center px-1">
        <AccordionTrigger className="py-2 hover:no-underline flex-1">
          <div className="flex items-center gap-3 flex-1">
            <span className="text-muted-foreground">
              {SECTION_ICONS[section.id] || <Settings className="w-4 h-4" />}
            </span>
            <span className={cn(
              'text-sm font-medium',
              isActive && 'text-primary'
            )}>
              {section.title}
            </span>
          </div>
        </AccordionTrigger>

        <Switch
          checked={section.enabled}
          onCheckedChange={() => toggleSectionVisibility(section.id)}
          className="scale-75 mr-1"
          onClick={(e) => e.stopPropagation()}
        />
      </div>

      <AccordionContent className="pb-4">
        <div className="px-1">
          {getSectionComponent(section.id)}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}

export function LeftSidebar() {
  const { activeResume, addCustomSection } = useResumeStore();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const sections = activeResume?.menuSections
    ?.filter((s) => !s.id.startsWith('custom'))
    .sort((a, b) => a.order - b.order) || [];

  const customSections = activeResume?.menuSections
    ?.filter((s) => s.id.startsWith('custom'))
    .sort((a, b) => a.order - b.order) || [];

  const allSections = [...sections, ...customSections];

  return (
    <div className="h-full flex flex-col">
      <ScrollArea ref={scrollAreaRef} className="flex-1">
        <div className="p-4 space-y-2">
          <Accordion
            type="multiple"
            defaultValue={['basic']}
            className="space-y-1"
          >
            {allSections.map((section) => (
              <React.Fragment key={section.id}>
                <SectionAccordionItem section={section} />
                <Separator className="my-1" />
              </React.Fragment>
            ))}
          </Accordion>

          <Button
            variant="outline"
            size="sm"
            className="w-full mt-2"
            onClick={() => {
              const id = `custom-${Date.now()}`;
              addCustomSection(id);
            }}
          >
            <Plus className="w-4 h-4 mr-2" />
            添加自定义模块
          </Button>
        </div>
      </ScrollArea>
    </div>
  );
}
