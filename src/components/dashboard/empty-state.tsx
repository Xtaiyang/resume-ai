import { FileX, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface EmptyStateProps {
  onCreateResume: () => void;
}

export function EmptyState({ onCreateResume }: EmptyStateProps) {
  return (
    <Card className="max-w-lg mx-auto p-12 text-center">
      <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-6">
        <FileX className="w-10 h-10 text-blue-600" />
      </div>
      <h2 className="text-xl font-semibold mb-2">还没有简历</h2>
      <p className="text-muted-foreground mb-8">
        开始创建您的第一份简历，选择心仪的模板开始编辑吧。
      </p>
      <Button size="lg" onClick={onCreateResume}>
        <Plus className="w-4 h-4 mr-2" />
        创建简历
      </Button>
    </Card>
  );
}
