import { useEffect, useState } from "react";
import {
  getAllTrialCredentials,
  addTrialCredential,
  deleteTrialCredential,
  updateTrialCredential,
  TrialCredential,
} from "@/lib/dataStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  AlertCircle,
  Edit2,
  Save,
  X,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  LogOut,
} from "lucide-react";

const ADMIN_PASSWORD = "Yossef123$";

export default function AdminFreeTrial() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [trialCredentials, setTrialCredentials] = useState<TrialCredential[]>([]);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");

  // Form states
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // Edit states
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState<{
    username: string;
    password: string;
  }>({ username: "", password: "" });

  // Show password states
  const [showPasswords, setShowPasswords] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadData();
  }, [isAuthenticated]);

  const loadData = async () => {
    if (isAuthenticated) {
      const data = await getAllTrialCredentials();
      setTrialCredentials(data);
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");

    if (adminPassword === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setAdminPassword("");
      await loadData();
    } else {
      setPasswordError("كلمة المرور غير صحيحة");
    }
  };

  const handleAddCredential = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newUsername || !newPassword) {
      setMessage("يرجى ملء جميع الحقول");
      setMessageType("error");
      return;
    }

    try {
      await addTrialCredential(newUsername, newPassword);
      setMessage("تم إضافة بيانات التجربة بنجاح!");
      setMessageType("success");
      setNewUsername("");
      setNewPassword("");
      await loadData();
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "خطأ في إضافة البيانات"
      );
      setMessageType("error");
    }
  };

  const handleDeleteCredential = async (credentialId: string) => {
    try {
      await deleteTrialCredential(credentialId);
      setMessage("تم حذف البيانات!");
      setMessageType("success");
      await loadData();
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "خطأ في حذف البيانات"
      );
      setMessageType("error");
    }
  };

  const handleEditStart = (credential: TrialCredential) => {
    setEditingId(credential.id);
    setEditFormData({
      username: credential.username,
      password: credential.password,
    });
  };

  const handleEditCancel = () => {
    setEditingId(null);
    setEditFormData({ username: "", password: "" });
  };

  const handleEditSave = async (credentialId: string) => {
    try {
      await updateTrialCredential(credentialId, editFormData);
      setMessage("تم تحديث البيانات!");
      setMessageType("success");
      setEditingId(null);
      setEditFormData({ username: "", password: "" });
      await loadData();
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "خطأ في تحديث البيانات"
      );
      setMessageType("error");
    }
  };

  const togglePasswordVisibility = (id: string) => {
    const newShowPasswords = new Set(showPasswords);
    if (newShowPasswords.has(id)) {
      newShowPasswords.delete(id);
    } else {
      newShowPasswords.add(id);
    }
    setShowPasswords(newShowPasswords);
  };

  if (!isAuthenticated) {
    return (
      <div
        className="min-h-screen bg-black flex items-center justify-center p-4"
        dir="rtl"
      >
        <Card className="w-full max-w-md bg-slate-900 border-yellow-600/30 p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span className="text-2xl font-bold text-black">🔑</span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">
              لوحة إدارة التجارب
            </h2>
            <p className="text-yellow-400 text-sm">ادخل كلمة المرور الإدارية</p>
          </div>

          {passwordError && (
            <Alert className="mb-4 bg-red-500/10 border-red-500/30">
              <AlertCircle className="h-4 w-4 text-red-400" />
              <AlertDescription className="text-red-400">
                {passwordError}
              </AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <Input
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-800 border-yellow-600/30 text-white placeholder-slate-500 focus:border-yellow-400"
                dir="rtl"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black font-bold py-2 rounded-lg transition-all shadow-lg"
            >
              دخول
            </Button>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black p-4 sm:p-8" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-1">
              إدارة حسابات التجارب
            </h1>
            <p className="text-yellow-400">
              أضف حسابات تجريبية جديدة لعملائك
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={() => {
                window.location.href = "/admin";
              }}
              className="bg-amber-500 hover:bg-amber-600 text-black font-bold flex items-center gap-2"
            >
              رجوع للوحة الرئيسية
            </Button>
            <Button
              onClick={() => setIsAuthenticated(false)}
              className="bg-red-600 hover:bg-red-700 text-white font-bold flex items-center gap-2"
            >
              <LogOut className="h-4 w-4" />
              تسجيل الخروج
            </Button>
          </div>
        </div>

        {/* Message Alert */}
        {message && (
          <Alert
            className={`mb-6 border-l-4 ${
              messageType === "success"
                ? "bg-green-500/10 border-l-green-500 border-green-500/30"
                : "bg-red-500/10 border-l-red-500 border-red-500/30"
            }`}
          >
            <AlertCircle
              className={`h-4 w-4 ${
                messageType === "success" ? "text-green-400" : "text-red-400"
              }`}
            />
            <AlertDescription
              className={messageType === "success" ? "text-green-400" : "text-red-400"}
            >
              {message}
            </AlertDescription>
          </Alert>
        )}

        {/* Add New Credential Section */}
        <Card className="mb-8 bg-gradient-to-br from-slate-900 to-slate-800 border-yellow-600/20 p-6 shadow-xl">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Plus className="h-5 w-5 text-yellow-400" />
            إضافة بيانات تجربة جديدة
          </h2>
          <form onSubmit={handleAddCredential} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              type="text"
              placeholder="اسم المستخدم"
              value={newUsername}
              onChange={(e) => setNewUsername(e.target.value)}
              className="bg-slate-800 border-yellow-600/30 text-white placeholder-slate-500 focus:border-yellow-400"
              dir="rtl"
            />
            <Input
              type="text"
              placeholder="كلمة المرور"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="bg-slate-800 border-yellow-600/30 text-white placeholder-slate-500 focus:border-yellow-400"
              dir="rtl"
            />
            <Button
              type="submit"
              className="bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black font-bold rounded-lg transition-all shadow-lg"
            >
              <Plus className="h-4 w-4 ml-2" />
              إضافة
            </Button>
          </form>
        </Card>

        {/* Credentials Table Section */}
        <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-yellow-600/20 p-6 shadow-xl overflow-hidden">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="text-yellow-400">📋</span>
            قائمة حسابات التجارب ({trialCredentials.length})
          </h2>

          {trialCredentials.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">📭</div>
              <p className="text-slate-400 text-lg">لا توجد حسابات متاحة حالياً</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-right text-white text-sm">
                <thead>
                  <tr className="border-b border-yellow-600/20 bg-slate-800/50">
                    <th className="px-4 py-4 font-semibold text-yellow-400">
                      اسم المستخدم
                    </th>
                    <th className="px-4 py-4 font-semibold text-yellow-400">
                      كلمة المرور
                    </th>
                    <th className="px-4 py-4 font-semibold text-yellow-400">
                      هاتف العميل
                    </th>
                    <th className="px-4 py-4 font-semibold text-yellow-400">
                      الحالة
                    </th>
                    <th className="px-4 py-4 font-semibold text-yellow-400">
                      الإجراءات
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {trialCredentials.map((credential) => (
                    <tr
                      key={credential.id}
                      className="border-b border-yellow-600/10 hover:bg-yellow-600/5 transition-colors"
                    >
                      <td className="px-4 py-4">
                        {editingId === credential.id ? (
                          <Input
                            type="text"
                            value={editFormData.username}
                            onChange={(e) =>
                              setEditFormData({
                                ...editFormData,
                                username: e.target.value,
                              })
                            }
                            className="bg-slate-800 border-yellow-600/30 text-white"
                            dir="rtl"
                          />
                        ) : (
                          <span className="font-mono text-yellow-300">
                            {credential.username}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          {editingId === credential.id ? (
                            <Input
                              type={
                                showPasswords.has(credential.id)
                                  ? "text"
                                  : "password"
                              }
                              value={editFormData.password}
                              onChange={(e) =>
                                setEditFormData({
                                  ...editFormData,
                                  password: e.target.value,
                                })
                              }
                              className="bg-slate-800 border-yellow-600/30 text-white flex-1"
                              dir="rtl"
                            />
                          ) : (
                            <span className="font-mono text-yellow-300">
                              {showPasswords.has(credential.id)
                                ? credential.password
                                : "••••••••"}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              togglePasswordVisibility(credential.id)
                            }
                            className="text-slate-400 hover:text-yellow-400 transition-colors"
                          >
                            {showPasswords.has(credential.id) ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        {credential.phone ? (
                          <span className="text-green-400 font-semibold">
                            {credential.phone}
                          </span>
                        ) : (
                          <span className="text-slate-500 italic">غير مسند</span>
                        )}
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold ${
                            credential.used
                              ? "bg-green-500/20 text-green-400 border border-green-500/30"
                              : "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                          }`}
                        >
                          {credential.used ? "✓ مستخدم" : "⏳ متاح"}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex gap-2">
                          {editingId === credential.id ? (
                            <>
                              <button
                                onClick={() =>
                                  handleEditSave(credential.id)
                                }
                                className="text-green-400 hover:text-green-300 transition-colors p-1 hover:bg-green-500/10 rounded"
                                title="حفظ"
                              >
                                <Save className="h-4 w-4" />
                              </button>
                              <button
                                onClick={handleEditCancel}
                                className="text-red-400 hover:text-red-300 transition-colors p-1 hover:bg-red-500/10 rounded"
                                title="إلغاء"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                onClick={() => handleEditStart(credential)}
                                className="text-blue-400 hover:text-blue-300 transition-colors p-1 hover:bg-blue-500/10 rounded"
                                title="تعديل"
                              >
                                <Edit2 className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() =>
                                  handleDeleteCredential(credential.id)
                                }
                                className="text-red-400 hover:text-red-300 transition-colors p-1 hover:bg-red-500/10 rounded"
                                title="حذف"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Stats */}
          <div className="mt-8 pt-6 border-t border-yellow-600/20 grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-slate-800/50 rounded-lg border border-yellow-600/20">
              <div className="text-2xl font-bold text-yellow-400">
                {trialCredentials.length}
              </div>
              <div className="text-sm text-slate-400 mt-1">إجمالي الحسابات</div>
            </div>
            <div className="text-center p-4 bg-slate-800/50 rounded-lg border border-green-600/20">
              <div className="text-2xl font-bold text-green-400">
                {trialCredentials.filter((c) => c.used).length}
              </div>
              <div className="text-sm text-slate-400 mt-1">حسابات مستخدمة</div>
            </div>
            <div className="text-center p-4 bg-slate-800/50 rounded-lg border border-yellow-600/20">
              <div className="text-2xl font-bold text-yellow-400">
                {trialCredentials.filter((c) => !c.used).length}
              </div>
              <div className="text-sm text-slate-400 mt-1">حسابات متاحة</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
