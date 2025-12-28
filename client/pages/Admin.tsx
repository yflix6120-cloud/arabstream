import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAllUsers,
  updateUserIPTVCredentials,
  getAllCredentials,
  addCredentialToPool,
  deleteCredentialFromPool,
  assignCredentialToUser,
  getRandomAvailableCredential,
} from "@/lib/dataStore";
import { User } from "@shared/api";
import { IPTVCredential } from "@/lib/dataStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { AlertCircle, Edit2, Save, X, Plus, Trash2, Check } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const ADMIN_PASSWORD = "Yossef123$";

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [users, setUsers] = useState<User[]>([]);
  const [credentials, setCredentials] = useState<IPTVCredential[]>([]);
  const [message, setMessage] = useState("");

  // Credentials pool form
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // Users management
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState<{
    iptvUsername: string;
    iptvPassword: string;
  }>({ iptvUsername: "", iptvPassword: "" });

  useEffect(() => {
    loadData();
  }, [isAuthenticated]);

  const loadData = async () => {
    if (isAuthenticated) {
      const usersData = await getAllUsers();
      const credentialsData = await getAllCredentials();
      setUsers(usersData);
      setCredentials(credentialsData);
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
      setMessage("يرجى إدخال اسم المستخدم وكلمة المرور");
      return;
    }

    try {
      await addCredentialToPool(newUsername, newPassword);
      setMessage("تم إضافة البيانات بنجاح!");
      setNewUsername("");
      setNewPassword("");
      await loadData();
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "خطأ في إضافة البيانات"
      );
    }
  };

  const handleDeleteCredential = async (credentialId: string) => {
    try {
      await deleteCredentialFromPool(credentialId);
      setMessage("تم حذف البيانات!");
      await loadData();
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "خطأ في حذف البيانات"
      );
    }
  };

  const handleAutoAssignCredential = async (userId: string) => {
    try {
      const availableCredential = await getRandomAvailableCredential();
      if (!availableCredential) {
        setMessage("لا توجد بيانات متاحة في المجموعة!");
        return;
      }

      await assignCredentialToUser(userId, availableCredential.id);
      setMessage("تم تعيين البيانات تلقائياً!");
      await loadData();
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "خطأ في تعيين البيانات"
      );
    }
  };

  const startEditing = (user: User) => {
    setEditingUserId(user.id);
    setEditFormData({
      iptvUsername: user.iptvUsername || "",
      iptvPassword: user.iptvPassword || "",
    });
  };

  const cancelEditing = () => {
    setEditingUserId(null);
    setEditFormData({ iptvUsername: "", iptvPassword: "" });
  };

  const saveCredentials = async (userId: string) => {
    try {
      await updateUserIPTVCredentials(
        userId,
        editFormData.iptvUsername,
        editFormData.iptvPassword
      );
      setMessage("تم تحديث البيانات بنجاح!");
      setTimeout(() => setMessage(""), 3000);
      await loadData();
      setEditingUserId(null);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "خطأ في تحديث البيانات"
      );
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="bg-slate-950 border border-slate-700/50 rounded-xl p-8">
            <h1 className="text-3xl font-bold text-white mb-2">لوحة التحكم</h1>
            <p className="text-slate-400 mb-8">أدخل كلمة مرور المسؤول للمتابعة</p>

            <form onSubmit={handleAdminLogin} className="space-y-6">
              {passwordError && (
                <Alert className="border-red-500/50 bg-red-500/10 rounded-lg">
                  <AlertCircle className="h-4 w-4 text-red-500" />
                  <AlertDescription className="text-red-400">
                    {passwordError}
                  </AlertDescription>
                </Alert>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  كلمة مرور المسؤول
                </label>
                <Input
                  type="password"
                  placeholder="أدخل كلمة المرور"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="bg-slate-900 border border-slate-700/50 text-white placeholder:text-slate-600 focus:border-amber-500/50 focus:outline-none"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-lg transition-colors"
              >
                الدخول إلى لوحة التحكم
              </Button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const availableCount = credentials.filter((c) => !c.assignedToUserId).length;
  const assignedCount = credentials.filter((c) => c.assignedToUserId).length;

  return (
    <div className="min-h-screen bg-black py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">لوحة التحكم</h1>
            <p className="text-slate-400">إدارة بيانات IPTV والمستخدمين</p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                window.location.href = "/admin/free-trial";
              }}
              className="bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 px-6 rounded-lg transition-colors cursor-pointer"
            >
              إدارة التجارب المجانية
            </button>
            <button
              type="button"
              onClick={() => {
                setIsAuthenticated(false);
                setUsers([]);
                setCredentials([]);
              }}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition-colors cursor-pointer"
            >
              تسجيل الخروج
            </button>
          </div>
        </div>

        {message && (
          <Alert className="mb-6 border-green-500/50 bg-green-500/10 rounded-lg">
            <AlertDescription className="text-green-400">
              {message}
            </AlertDescription>
          </Alert>
        )}

        {/* Credentials Pool Management */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-slate-950 border border-slate-700/50 rounded-xl p-6">
            <h2 className="text-2xl font-bold text-white mb-6">إضافة بيانات IPTV</h2>

            <form onSubmit={handleAddCredential} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    اسم المستخدم
                  </label>
                  <Input
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    placeholder="أدخل اسم المستخدم"
                    className="bg-slate-900 border border-slate-700/50 text-white placeholder:text-slate-600 focus:border-amber-500/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    كلمة المرور
                  </label>
                  <Input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="أدخل كلمة المرور"
                    className="bg-slate-900 border border-slate-700/50 text-white placeholder:text-slate-600 focus:border-amber-500/50 focus:outline-none"
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                إضافة إلى المجموعة
              </Button>
            </form>
          </div>

          <div className="bg-slate-950 border border-slate-700/50 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-6">حالة البيانات</h3>

            <div className="space-y-4">
              <div className="bg-slate-900/50 rounded-lg p-4">
                <div className="text-3xl font-bold text-green-400">{availableCount}</div>
                <div className="text-slate-400 text-sm">متاحة</div>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4">
                <div className="text-3xl font-bold text-amber-400">{assignedCount}</div>
                <div className="text-slate-400 text-sm">معينة</div>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-4">
                <div className="text-3xl font-bold text-blue-400">{credentials.length}</div>
                <div className="text-slate-400 text-sm">الإجمالي</div>
              </div>
            </div>
          </div>
        </div>

        {/* Credentials Pool List */}
        <div className="bg-slate-950 border border-slate-700/50 rounded-xl overflow-hidden mb-8">
          <div className="p-6 border-b border-slate-700">
            <h2 className="text-xl font-bold text-white">مجموعة البيانات</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-900/50 border-b border-slate-700">
                <tr>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">
                    اسم المستخدم
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">
                    كلمة المرور
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">
                    الحالة
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">
                    الإجراءات
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {credentials.map((cred) => (
                  <tr
                    key={cred.id}
                    className="hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="px-6 py-4 text-white font-mono">{cred.username}</td>
                    <td className="px-6 py-4 text-slate-400 font-mono">
                      {"•".repeat(cred.password.length)}
                    </td>
                    <td className="px-6 py-4">
                      {cred.assignedToUserId ? (
                        <span className="inline-flex items-center gap-1 bg-amber-500/20 text-amber-400 px-3 py-1 rounded-full text-sm">
                          <Check className="w-4 h-4" />
                          معينة
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                          متاحة
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <Button
                        onClick={() => handleDeleteCredential(cred.id)}
                        size="sm"
                        variant="ghost"
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {credentials.length === 0 && (
            <div className="text-center py-12 text-slate-400">
              <p>لا توجد بيانات في المجموعة حالياً. أضف بعض البيانات للبدء!</p>
            </div>
          )}
        </div>

        {/* Users Management */}
        <div className="bg-slate-950 border border-slate-700/50 rounded-xl overflow-hidden">
          <div className="p-6 border-b border-slate-700">
            <h2 className="text-xl font-bold text-white">المستخدمون</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-900/50 border-b border-slate-700">
                <tr>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">
                    رقم الهاتف
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">
                    اسم المستخدم
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">
                    كلمة المرور
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">
                    الاشتراك
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">
                    الإجراءات
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="px-6 py-4 text-white">{user.phone}</td>
                    <td className="px-6 py-4">
                      {editingUserId === user.id ? (
                        <Input
                          value={editFormData.iptvUsername}
                          onChange={(e) =>
                            setEditFormData({
                              ...editFormData,
                              iptvUsername: e.target.value,
                            })
                          }
                          className="max-w-xs bg-slate-900 border border-slate-700/50 text-white"
                          placeholder="اسم المستخدم"
                        />
                      ) : (
                        <span className="text-slate-400 font-mono">
                          {user.iptvUsername || "—"}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {editingUserId === user.id ? (
                        <Input
                          type="password"
                          value={editFormData.iptvPassword}
                          onChange={(e) =>
                            setEditFormData({
                              ...editFormData,
                              iptvPassword: e.target.value,
                            })
                          }
                          className="max-w-xs bg-slate-900 border border-slate-700/50 text-white"
                          placeholder="كلمة المرور"
                        />
                      ) : (
                        <span className="text-slate-400 font-mono">
                          {user.iptvPassword
                            ? "•".repeat(user.iptvPassword.length)
                            : "—"}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-white text-sm">
                        {user.subscription ? (
                          <>
                            <div className="font-semibold">
                              {user.subscription.planName}
                            </div>
                            <div className="text-slate-400">
                              €{user.subscription.price}
                            </div>
                          </>
                        ) : (
                          <span className="text-slate-400">لا توجد خطة نشطة</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {editingUserId === user.id ? (
                        <div className="flex gap-2">
                          <Button
                            onClick={() => saveCredentials(user.id)}
                            size="sm"
                            className="bg-green-600 hover:bg-green-700 text-white"
                          >
                            <Save className="w-4 h-4 mr-1" />
                            حفظ
                          </Button>
                          <Button
                            onClick={cancelEditing}
                            size="sm"
                            variant="ghost"
                            className="text-slate-300 hover:text-slate-100"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          {!user.iptvUsername && availableCount > 0 && (
                            <Button
                              onClick={() => handleAutoAssignCredential(user.id)}
                              size="sm"
                              className="bg-blue-600 hover:bg-blue-700 text-white text-xs"
                            >
                              تعيين تلقائي
                            </Button>
                          )}
                          <Button
                            onClick={() => startEditing(user)}
                            size="sm"
                            variant="ghost"
                            className="text-amber-400 hover:text-amber-300"
                          >
                            <Edit2 className="w-4 h-4 mr-1" />
                            تعديل
                          </Button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {users.length === 0 && (
            <div className="text-center py-12 text-slate-400">
              <p>لا يوجد مستخدمون حالياً</p>
            </div>
          )}
        </div>

        <div className="mt-8 p-6 bg-slate-900/50 rounded-xl border border-slate-700">
          <h3 className="text-white font-semibold mb-3">كيف يعمل النظام</h3>
          <ol className="text-slate-400 text-sm space-y-2 list-decimal list-inside">
            <li>أضف بيانات IPTV إلى المجموعة (اسم المستخدم وكلمة المرور)</li>
            <li>عندما ينهي العميل الدفع، سيظهر في قائمة المستخدمين</li>
            <li>انقر على "تعيين تلقائي" لإعطاءهم بيانات عشوائية من المجموعة</li>
            <li>أو انقر على "تعديل" لتعيين البيانات يدويًا</li>
            <li>سيرى العميل بياناته فوراً على لوحة التحكم الخاصة به</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
