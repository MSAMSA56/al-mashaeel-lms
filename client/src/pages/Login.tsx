import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, AlertCircle } from "lucide-react";
import { APP_TITLE, ROLE_LABELS, ROLE_COLORS, WHATSAPP_NUMBER } from "@/const";
import { trpc } from "@/lib/trpc";

const DEMO_ACCOUNTS = [
  {
    name: "أحمد محمد العلي",
    email: "ahmed@almashaeel.edu.sa",
    role: "student",
  },
  {
    name: "خالد احمد السالمي",
    email: "almashaeel.edu.sa@خالد",
    role: "teacher",
  },
  {
    name: "عبدالله محمد الإدريسي",
    email: "admin@almashaeel.edu.sa",
    role: "director",
  },
];

export default function Login() {
  const [, navigate] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedDemo, setSelectedDemo] = useState<string | null>(null);

  const loginMutation = trpc.auth.login.useMutation({
    onSuccess: () => {
      navigate("/dashboard");
    },
    onError: (err: any) => {
      setError(err.message || "فشل تسجيل الدخول");
      setLoading(false);
    },
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!email || !password) {
      setError("يرجى ملء جميع الحقول");
      setLoading(false);
      return;
    }

    try {
      await loginMutation.mutateAsync({ email, password });
    } catch (err: any) {
      // Error is handled by onError callback
    }
  };

  const handleDemoLogin = (demoEmail: string) => {
    setSelectedDemo(demoEmail);
    setEmail(demoEmail);
    setPassword("password123");
    setError("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <h1 className="text-4xl font-bold text-white">{APP_TITLE}</h1>
            <div className="text-3xl">🚀</div>
          </div>
          <p className="text-slate-400">اختر دورك للدخول إلى النظام</p>
        </div>

        {/* Role Selection Cards */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          {DEMO_ACCOUNTS.map((account) => {
            const roleColor = ROLE_COLORS[account.role];
            const isSelected = selectedDemo === account.email;

            return (
              <button
                key={account.email}
                onClick={() => handleDemoLogin(account.email)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  isSelected
                    ? `${roleColor.border} ${roleColor.bg} bg-opacity-20`
                    : "border-slate-600 hover:border-slate-500"
                } text-white text-center`}
              >
                <div className="text-2xl mb-2">
                  {account.role === "student" && "👨‍🎓"}
                  {account.role === "teacher" && "👨‍🏫"}
                  {account.role === "director" && "⭐"}
                  {account.role === "admin" && "⚙️"}
                </div>
                <div className="font-semibold text-sm">{ROLE_LABELS[account.role]}</div>
                <div className="text-xs text-slate-300 mt-1">{account.name}</div>
              </button>
            );
          })}
        </div>

        {/* Login Card */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="text-center">
            <CardTitle className="text-white">مرحباً بك</CardTitle>
            <CardDescription className="text-slate-400">
              سجل دخولك للوصول إلى النظام
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              {error && (
                <Alert variant="destructive" className="bg-red-900/20 border-red-800">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription className="text-red-300">{error}</AlertDescription>
                </Alert>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  البريد الإلكتروني
                </label>
                <Input
                  type="email"
                  placeholder="example@almashaeel.edu.sa"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  className="bg-slate-700 border-slate-600 text-white placeholder-slate-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  كلمة المرور
                </label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  className="bg-slate-700 border-slate-600 text-white placeholder-slate-500"
                />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white font-semibold h-10"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    جاري تسجيل الدخول...
                  </>
                ) : (
                  "تسجيل الدخول"
                )}
              </Button>

              <Button
                type="button"
                variant="outline"
                className="w-full border-slate-600 text-slate-300 hover:bg-slate-700"
                onClick={() => {
                  setEmail("");
                  setPassword("");
                  setSelectedDemo(null);
                  setError("");
                }}
              >
                مسح البيانات
              </Button>
            </form>

            {/* Password Recovery */}
            <div className="mt-6 pt-6 border-t border-slate-700">
              <p className="text-sm text-slate-400 mb-3">هل نسيت كلمة المرور؟</p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=مرحباً، أحتاج إلى استعادة كلمة المرور. بريدي الإلكتروني: ${email || "البريد الإلكتروني"}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 text-sm font-medium"
              >
                <span>تواصل معنا عبر WhatsApp</span>
                <span>→</span>
              </a>
              <p className="text-xs text-slate-500 mt-2">
                {WHATSAPP_NUMBER}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Demo Info */}
        <div className="mt-6 p-4 bg-slate-700/50 rounded-lg border border-slate-600">
          <p className="text-xs text-slate-400">
            <span className="font-semibold text-slate-300">ملاحظة:</span> هذا نسخة تجريبية. اختر أحد الحسابات أعلاه لتسجيل الدخول.
          </p>
        </div>
      </div>
    </div>
  );
}
