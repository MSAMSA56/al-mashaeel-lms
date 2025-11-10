import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, AlertCircle, ArrowRight } from "lucide-react";
import { APP_TITLE, ROLE_LABELS, ROLE_COLORS, WHATSAPP_NUMBER } from "@/const";
import { trpc } from "@/lib/trpc";

type LoginStep = "role" | "grade" | "credentials";

export default function Login() {
  const [, navigate] = useLocation();
  const [step, setStep] = useState<LoginStep>("role");
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [selectedGrade, setSelectedGrade] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loginMutation = trpc.auth.login.useMutation({
    onSuccess: () => {
      navigate("/dashboard");
    },
    onError: (err: any) => {
      setError(err.message || "فشل تسجيل الدخول");
      setLoading(false);
    },
  });

  const handleRoleSelect = (role: string) => {
    setSelectedRole(role);
    if (role === "student") {
      setStep("grade");
    } else {
      setStep("credentials");
    }
    setError("");
  };

  const handleGradeSelect = (grade: string) => {
    setSelectedGrade(grade);
    setStep("credentials");
    setError("");
  };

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

  const handleBack = () => {
    if (step === "credentials") {
      if (selectedRole === "student") {
        setStep("grade");
      } else {
        setStep("role");
      }
    } else if (step === "grade") {
      setStep("role");
    }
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
        </div>

        {/* Step 1: Role Selection */}
        {step === "role" && (
          <div className="space-y-4">
            <p className="text-center text-slate-400 mb-6">اختر دورك للدخول إلى النظام</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { role: "student", icon: "👨‍🎓", label: "طالب" },
                { role: "teacher", icon: "👨‍🏫", label: "معلم" },
                { role: "admin", icon: "⚙️", label: "إدارة" },
                { role: "director", icon: "⭐", label: "مدير" },
              ].map((item) => {
                const roleColor = ROLE_COLORS[item.role];
                return (
                  <button
                    key={item.role}
                    onClick={() => handleRoleSelect(item.role)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      selectedRole === item.role
                        ? `${roleColor.border} ${roleColor.bg} bg-opacity-20`
                        : "border-slate-600 hover:border-slate-500"
                    } text-white text-center`}
                  >
                    <div className="text-3xl mb-2">{item.icon}</div>
                    <div className="font-semibold text-sm">{item.label}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 2: Grade Selection (for students) */}
        {step === "grade" && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-6">
              <button
                onClick={handleBack}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
              <p className="text-slate-400">اختر قسمك الدراسي</p>
            </div>
            <div className="space-y-2">
              {[
                { id: "1", name: "الصف الأول الثانوي" },
                { id: "2", name: "الصف الثاني الثانوي" },
                { id: "3", name: "الصف الثالث الثانوي" },
              ].map((grade) => (
                <button
                  key={grade.id}
                  onClick={() => handleGradeSelect(grade.id)}
                  className={`w-full p-3 rounded-lg border-2 transition-all text-white text-right ${
                    selectedGrade === grade.id
                      ? "border-blue-500 bg-blue-500 bg-opacity-20"
                      : "border-slate-600 hover:border-slate-500"
                  }`}
                >
                  {grade.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Credentials */}
        {step === "credentials" && (
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                {selectedRole && (
                  <>
                    <span className="text-2xl">
                      {selectedRole === "student" && "👨‍🎓"}
                      {selectedRole === "teacher" && "👨‍🏫"}
                      {selectedRole === "admin" && "⚙️"}
                      {selectedRole === "director" && "⭐"}
                    </span>
                    <button
                      onClick={handleBack}
                      className="text-slate-400 hover:text-white transition-colors ml-2"
                    >
                      <ArrowRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
              <CardTitle className="text-white">
                {selectedRole && ROLE_LABELS[selectedRole]}
                {selectedGrade && ` - الصف ${selectedGrade}`}
              </CardTitle>
              <CardDescription className="text-slate-400">
                أدخل بيانات الدخول الخاصة بك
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
                <p className="text-xs text-slate-500 mt-2">{WHATSAPP_NUMBER}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo Info */}
        <div className="mt-6 p-4 bg-slate-700/50 rounded-lg border border-slate-600">
          <p className="text-xs text-slate-400">
            <span className="font-semibold text-slate-300">ملاحظة:</span> هذا نظام حقيقي. استخدم بيانات الدخول الخاصة بك.
          </p>
        </div>
      </div>
    </div>
  );
}
