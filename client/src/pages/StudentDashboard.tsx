import { Navbar } from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/_core/hooks/useAuth';
import { useLocation } from 'wouter';
import { useEffect } from 'react';
import { BookOpen, FileText, ClipboardList, Bell } from 'lucide-react';

export default function StudentDashboard() {
  const { user, loading } = useAuth();
  const [, navigate] = useLocation();

  useEffect(() => {
    if (!loading && (!user || user.role !== 'student')) {
      navigate('/');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">جاري التحميل...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            مرحباً {user?.name}
          </h2>
          <p className="text-slate-400">لوحة تحكم الطالب</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-blue-400" />
                الحصص القادمة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-white">3</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <FileText className="h-4 w-4 text-green-400" />
                الواجبات المعلقة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-white">2</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <ClipboardList className="h-4 w-4 text-yellow-400" />
                الامتحانات القادمة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-white">1</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <Bell className="h-4 w-4 text-red-400" />
                الإشعارات الجديدة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-white">5</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Schedule Section */}
          <Card className="lg:col-span-2 bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-blue-400" />
                الجدول الدراسي
              </CardTitle>
              <CardDescription className="text-slate-400">
                حصصك الدراسية لهذا الأسبوع
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { day: 'السبت', time: '08:00 - 09:00', subject: 'الرياضيات', teacher: 'أ. محمد' },
                  { day: 'السبت', time: '09:00 - 10:00', subject: 'اللغة العربية', teacher: 'أ. فاطمة' },
                  { day: 'الأحد', time: '08:00 - 09:00', subject: 'العلوم', teacher: 'أ. علي' },
                ].map((item, idx) => (
                  <div key={idx} className="p-3 bg-slate-700/50 rounded-lg border border-slate-600">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-white">{item.subject}</p>
                        <p className="text-sm text-slate-400">{item.teacher}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-slate-300">{item.day}</p>
                        <p className="text-xs text-slate-500">{item.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Notifications Section */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Bell className="h-5 w-5 text-red-400" />
                الإشعارات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { title: 'واجب جديد', desc: 'الرياضيات', time: 'قبل ساعة' },
                  { title: 'امتحان قادم', desc: 'العلوم', time: 'غداً' },
                  { title: 'رسالة من المعلم', desc: 'أ. محمد', time: 'قبل يومين' },
                ].map((item, idx) => (
                  <div key={idx} className="p-2 bg-slate-700/50 rounded-lg border border-slate-600 text-sm">
                    <p className="font-medium text-white">{item.title}</p>
                    <p className="text-xs text-slate-400">{item.desc}</p>
                    <p className="text-xs text-slate-500 mt-1">{item.time}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Assignments Section */}
        <Card className="mt-6 bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <FileText className="h-5 w-5 text-green-400" />
              الواجبات والامتحانات
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { type: 'واجب', subject: 'الرياضيات', deadline: '2025-01-15', status: 'معلق' },
                { type: 'امتحان', subject: 'العلوم', deadline: '2025-01-18', status: 'قادم' },
                { type: 'واجب', subject: 'اللغة العربية', deadline: '2025-01-16', status: 'معلق' },
              ].map((item, idx) => (
                <div key={idx} className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
                  <div className="flex justify-between items-start mb-3">
                    <span className={`text-xs font-semibold px-2 py-1 rounded ${
                      item.type === 'واجب' ? 'bg-green-900/30 text-green-300' : 'bg-yellow-900/30 text-yellow-300'
                    }`}>
                      {item.type}
                    </span>
                    <span className={`text-xs font-semibold px-2 py-1 rounded ${
                      item.status === 'معلق' ? 'bg-red-900/30 text-red-300' : 'bg-blue-900/30 text-blue-300'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                  <p className="font-semibold text-white mb-2">{item.subject}</p>
                  <p className="text-sm text-slate-400 mb-3">الموعد: {item.deadline}</p>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm">
                    عرض التفاصيل
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
