'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/store/appStore';
import { useApi } from '@/hooks/useApi';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  GraduationCap,
  Briefcase,
  Award,
  Calendar,
  FileText,
  RefreshCw,
  LogOut,
  ChevronRight,
  Settings,
} from 'lucide-react';

export default function SettingsPage() {
  const router = useRouter();
  const { userInfo, trainingData, resumeData, token } = useAppStore();
  const { reload } = useApi();

  const [activeSection, setActiveSection] = useState<'profile' | 'data'>('profile');

  // JWT payload 解析
  const getJwtPayload = () => {
    if (!token) return null;
    try {
      const parts = token.split('.');
      if (parts.length !== 3) return null;
      const payload = parts[1];
      const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
      return JSON.parse(decoded);
    } catch {
      return null;
    }
  };

  const jwtPayload = getJwtPayload();

  if (!userInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center max-w-md">
          <User className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-lg font-semibold mb-2">无法加载用户信息</h2>
          <p className="text-muted-foreground mb-4">请从第三方系统跳转至本页面</p>
          <Button onClick={() => router.push('/')}>返回首页</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* 顶部导航栏 */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center px-4 gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-blue-600" />
            <span className="font-semibold text-lg">设置</span>
          </div>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="max-w-4xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* 左侧菜单 */}
          <div className="md:col-span-1">
            <nav className="space-y-1">
              <button
                onClick={() => setActiveSection('profile')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  activeSection === 'profile' ? 'bg-blue-50 text-blue-600' : 'hover:bg-muted'
                }`}
              >
                <User className="w-4 h-4" />
                账户信息
              </button>
              <button
                onClick={() => setActiveSection('data')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  activeSection === 'data' ? 'bg-blue-50 text-blue-600' : 'hover:bg-muted'
                }`}
              >
                <FileText className="w-4 h-4" />
                我的数据
              </button>
            </nav>
          </div>

          {/* 右侧内容 */}
          <div className="md:col-span-3">
            {/* 账户信息 */}
            {activeSection === 'profile' && (
              <div className="space-y-6">
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold">账户信息</h2>
                    <Button variant="outline" size="sm" onClick={reload}>
                      <RefreshCw className="w-4 h-4 mr-2" />
                      刷新数据
                    </Button>
                  </div>

                  {/* 用户基本信息 */}
                  <div className="flex items-start gap-4 mb-6 pb-6 border-b">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                      <User className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold">{userInfo.name}</h3>
                      <p className="text-muted-foreground">{userInfo.xueli} | {userInfo.major}</p>
                    </div>
                  </div>

                  {/* 详细信息 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">联系电话</p>
                        <p className="text-sm font-medium">{userInfo.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">电子邮箱</p>
                        <p className="text-sm font-medium">{userInfo.email || '未填写'}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <GraduationCap className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">毕业院校</p>
                        <p className="text-sm font-medium">{userInfo.college} | {userInfo.degrees}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Briefcase className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">个人信息</p>
                        <p className="text-sm font-medium">
                          {userInfo.sexs} | {userInfo.ages}岁 | {userInfo.nation}族
                        </p>
                      </div>
                    </div>
                    {userInfo.skills && (
                      <div className="sm:col-span-2">
                        <p className="text-xs text-muted-foreground mb-2">专业技能</p>
                        <div className="flex flex-wrap gap-2">
                          {userInfo.skills.split(',').map((skill, index) => (
                            <Badge key={index} variant="secondary">
                              {skill.trim()}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </Card>

                {/* 第三方系统信息 */}
                {jwtPayload && (
                  <Card className="p-6">
                    <h2 className="text-lg font-semibold mb-4">第三方系统信息</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground">机构名称</p>
                        <p className="text-sm font-medium">{jwtPayload.institution_name || '未知'}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">机构编号</p>
                        <p className="text-sm font-medium">{jwtPayload.institution_id || '未知'}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">用户角色</p>
                        <Badge variant="outline">{jwtPayload.role || '未知'}</Badge>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">用户ID</p>
                        <p className="text-sm font-medium">{jwtPayload.user_id || '未知'}</p>
                      </div>
                      {jwtPayload.permissions && (
                        <div className="sm:col-span-2">
                          <p className="text-xs text-muted-foreground mb-2">权限列表</p>
                          <div className="flex flex-wrap gap-2">
                            {jwtPayload.permissions.map((perm: string, index: number) => (
                              <Badge key={index} variant="secondary">
                                {perm}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </Card>
                )}
              </div>
            )}

            {/* 我的数据 */}
            {activeSection === 'data' && (
              <div className="space-y-6">
                {/* 培训记录 */}
                <Card className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Award className="w-5 h-5 text-blue-600" />
                    <h2 className="text-lg font-semibold">培训记录</h2>
                    <Badge variant="secondary">{trainingData?.length || 0} 条</Badge>
                  </div>
                  {trainingData && trainingData.length > 0 ? (
                    <div className="space-y-3">
                      {trainingData.slice(0, 5).map((item, idx) => (
                        <div key={`training-${idx}`} className="p-3 bg-muted rounded-lg">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-sm">{item.name}</span>
                            <Badge variant="outline">{item.grades}</Badge>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Calendar className="w-3 h-3" />
                            <span>{item.trainDate}</span>
                            {item.degrees && (
                              <>
                                <span>·</span>
                                <span>{item.degrees}</span>
                              </>
                            )}
                          </div>
                        </div>
                      ))}
                      {trainingData.length > 5 && (
                        <p className="text-sm text-muted-foreground text-center py-2">
                          还有 {trainingData.length - 5} 条培训记录
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="text-center text-muted-foreground py-8">暂无培训记录</p>
                  )}
                </Card>

                {/* 工作经历 */}
                <Card className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Briefcase className="w-5 h-5 text-green-600" />
                    <h2 className="text-lg font-semibold">工作经历</h2>
                    <Badge variant="secondary">{resumeData?.jobXs?.length || 0} 条</Badge>
                  </div>
                  {resumeData?.jobXs && resumeData.jobXs.length > 0 ? (
                    <div className="space-y-3">
                      {resumeData.jobXs.map((item) => (
                        <div key={`job-${item.id}`} className="p-3 bg-muted rounded-lg">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-sm">{item.units}</span>
                            <span className="text-xs text-muted-foreground">{item.position}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Calendar className="w-3 h-3" />
                            <span>{item.startDate} - {item.endDate}</span>
                          </div>
                          {item.remarks && (
                            <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                              {item.remarks}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-muted-foreground py-8">暂无工作经历</p>
                  )}
                </Card>

                {/* 项目经验 */}
                <Card className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <FileText className="w-5 h-5 text-purple-600" />
                    <h2 className="text-lg font-semibold">项目经验</h2>
                    <Badge variant="secondary">{resumeData?.proje?.length || 0} 条</Badge>
                  </div>
                  {resumeData?.proje && resumeData.proje.length > 0 ? (
                    <div className="space-y-3">
                      {resumeData.proje.map((item) => (
                        <div key={`project-${item.id}`} className="p-3 bg-muted rounded-lg">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-sm">{item.name}</span>
                            <span className="text-xs text-muted-foreground">{item.position}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Calendar className="w-3 h-3" />
                            <span>{item.startDate} - {item.endDate}</span>
                          </div>
                          {item.duties && (
                            <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                              {item.duties}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-muted-foreground py-8">暂无项目经验</p>
                  )}
                </Card>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
