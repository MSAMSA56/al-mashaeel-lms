import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import { ROLE_LABELS } from "@/const";

export default function Dashboard() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate("/login");
    }
  }, [loading, isAuthenticated, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">مرحباً {user.name || user.email}</h1>
        
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <h2 className="text-2xl font-semibold mb-4">معلومات الحساب</h2>
          
          <div className="space-y-4">
            <div>
              <span className="text-slate-400">البريد الإلكتروني:</span>
              <p className="text-lg font-medium">{user.email}</p>
            </div>
            
            <div>
              <span className="text-slate-400">الدور:</span>
              <p className="text-lg font-medium">{ROLE_LABELS[user.role] || user.role}</p>
            </div>
            
            <div>
              <span className="text-slate-400">معرّف المستخدم:</span>
              <p className="text-lg font-medium">{user.id}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 p-6 bg-blue-900/20 border border-blue-700 rounded-lg">
          <p className="text-blue-300">
            ✨ هذه نسخة تجريبية من النظام. سيتم إضافة المزيد من الميزات قريباً.
          </p>
        </div>
      </div>
    </div>
  );
}
