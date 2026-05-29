import { AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export function NoPermissionView() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-8 h-8 text-amber-600" />
        </div>
        <h2 className="text-xl font-semibold mb-2">无法加载用户信息</h2>
        <p className="text-muted-foreground mb-6">
          请从第三方系统跳转至本页面，或检查您的访问权限。
        </p>
        <Button onClick={() => window.history.back()}>
          返回第三方系统
        </Button>
      </Card>
    </div>
  );
}
