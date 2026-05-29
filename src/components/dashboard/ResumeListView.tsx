'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useResumeStore } from '@/store/useResumeStore';
import { Button } from '@/components/ui/button';
import { ResumeCard } from '@/components/dashboard/resume-card';
import { EmptyState } from '@/components/dashboard/empty-state';
import {
  Plus,
} from 'lucide-react';

interface ResumeListViewProps {
  onCreateResume: () => void;
}

export function ResumeListView({ onCreateResume }: ResumeListViewProps) {
  const router = useRouter();
  const { resumes, deleteResume, duplicateResume } = useResumeStore();

  const resumeList = Object.values(resumes).sort((a, b) => {
    const timeA = new Date(a.updatedAt || a.createdAt || 0).getTime();
    const timeB = new Date(b.updatedAt || b.createdAt || 0).getTime();
    return timeB - timeA;
  });

  const handleEditResume = (resumeId: string) => {
    router.push(`/workbench?id=${resumeId}`);
  };

  const handleDuplicateResume = (resumeId: string) => {
    duplicateResume(resumeId);
  };

  const handleDeleteResume = (resumeId: string) => {
    deleteResume(resumeId);
  };

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">我的简历</h1>
          <p className="text-sm text-muted-foreground mt-1">
            共 {resumeList.length} 份简历
          </p>
        </div>
        <Button onClick={onCreateResume}>
          <Plus className="w-4 h-4 mr-2" />
          新建简历
        </Button>
      </div>

      {resumeList.length === 0 && <EmptyState onCreateResume={onCreateResume} />}

      {resumeList.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
          <button
            onClick={onCreateResume}
            className="border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-3 transition-colors aspect-[210/297] hover:border-blue-500 hover:bg-blue-50/50"
          >
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
              <Plus className="w-6 h-6 text-muted-foreground" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">创建新简历</span>
          </button>

          {resumeList.map((resume, index) => (
            <motion.div
              key={resume.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.08 }}
              className="aspect-[210/297]"
            >
              <ResumeCard
                resume={resume}
                onEdit={() => handleEditResume(resume.id)}
                onDuplicate={() => handleDuplicateResume(resume.id)}
                onDelete={() => handleDeleteResume(resume.id)}
              />
            </motion.div>
          ))}
        </div>
      )}
    </>
  );
}
