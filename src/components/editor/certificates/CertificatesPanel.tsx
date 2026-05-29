'use client';

import React from 'react';
import { PlusCircle, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Reorder, motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useResumeStore } from '@/store/useResumeStore';
import { Certificate } from '@/types/resume-types';
import { generateUUID } from '@/utils/uuid';

const itemAnimations = {
  initial: { opacity: 0, y: 0 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 0 },
  transition: { type: 'spring' as const, stiffness: 500, damping: 50, mass: 1 },
};

interface CertificateItemProps {
  certificate: Certificate;
  onUpdate: (certificate: Certificate) => void;
  onDelete: (id: string) => void;
  onReorderEnd: () => void;
}

const CertificateItem: React.FC<CertificateItemProps> = ({
  certificate,
  onUpdate,
  onDelete,
  onReorderEnd,
}) => {
  return (
    <Reorder.Item
      value={certificate}
      id={certificate.id}
      className="group touch-none list-none"
      onDragEnd={onReorderEnd}
    >
      <motion.div
        {...itemAnimations}
        className={cn(
          'grid grid-cols-[1fr,1fr,auto,auto,auto] gap-3 items-center p-3',
          'bg-card rounded-xl',
          'border border-border',
          'transition-all duration-200',
          'hover:border-primary/20',
          !certificate.visible && 'opacity-60'
        )}
      >
        <Input
          value={certificate.name}
          onChange={(e) => onUpdate({ ...certificate, name: e.target.value })}
          placeholder="证书名称"
          className="bg-background/50 border-border focus:border-primary"
        />
        <Input
          value={certificate.issuer}
          onChange={(e) => onUpdate({ ...certificate, issuer: e.target.value })}
          placeholder="颁发机构"
          className="bg-background/50 border-border focus:border-primary"
        />
        <Input
          type="date"
          value={certificate.date}
          onChange={(e) => onUpdate({ ...certificate, date: e.target.value })}
          className="bg-background/50 border-border focus:border-primary w-36"
        />
        <Switch
          checked={certificate.visible}
          onCheckedChange={(checked) => onUpdate({ ...certificate, visible: checked })}
        />
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground hover:text-destructive"
          onClick={() => onDelete(certificate.id)}
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </motion.div>
    </Reorder.Item>
  );
};

function CertificatesPanel() {
  const { activeResume, updateCertificate, updateCertificateBatch, deleteCertificate } = useResumeStore();
  const certificates = activeResume?.certificates || [];

  const handleAdd = () => {
    const newCert: Certificate = {
      id: generateUUID(),
      name: '',
      issuer: '',
      date: '',
      visible: true,
    };
    updateCertificate(newCert);
  };

  const handleUpdate = (certificate: Certificate) => {
    updateCertificate(certificate);
  };

  const handleDelete = (id: string) => {
    deleteCertificate(id);
  };

  const handleReorderEnd = () => {
    updateCertificateBatch(certificates);
  };

  return (
    <div className={cn('space-y-4 px-4 py-4 rounded-lg', 'bg-card border-border')}>
      <Reorder.Group
        axis="y"
        values={certificates}
        onReorder={(newOrder) => {
          updateCertificateBatch(newOrder);
        }}
        className="space-y-3"
      >
        {certificates.map((cert) => (
          <CertificateItem
            key={cert.id}
            certificate={cert}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
            onReorderEnd={handleReorderEnd}
          />
        ))}
      </Reorder.Group>

      <Button onClick={handleAdd} className="w-full">
        <PlusCircle className="w-4 h-4 mr-2" />
        添加证书
      </Button>
    </div>
  );
}

export default CertificatesPanel;
