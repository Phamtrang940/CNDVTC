import { useState } from "react";
import { User, Users, Lock, Save, Trash2, Edit3, X, Facebook, MessageSquare } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";

const INITIAL_MEMBERS = [
  { id: 1, name: "Nguyễn Văn A", email: "vana@company.com", phone: "0912345678", role: "Quản trị viên", position: "Giám đốc" },
  { id: 2, name: "Trần Thị B", email: "thib@company.com", phone: "0987654321", role: "Đăng việc làm", position: "Nhân viên" },
];

export default function BusinessAccount() {
  const [activeTab, setActiveTab] = useState("profile");
  const [members, setMembers] = useState(INITIAL_MEMBERS);
  const [editingMember, setEditingMember] = useState<any>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleAction = (msg: string) => {
    alert(msg);
  };

  const handleDeleteMember = (id: number) => {
    if (window.confirm("Bạn có chắc muốn xóa tài khoản này khỏi công ty?")) {
      setMembers(members.filter((m) => m.id !== id));
      handleAction("Xóa thành công");
    }
  };

  const handleEditMember = (member: any) => {
    setEditingMember(member);
    setIsEditModalOpen(true);
  };

  return (
    <div className="max-w-6xl mx-auto pb-10 animate-in fade-in duration-500">
      {/* 1. Tiêu đề chính */}
      <h2 className="text-2xl font-bold text-[#001F3F] tracking-tight mb-12 ml-2">Cài đặt tài khoản</h2>

      {/* 2. Thanh chọn Tab */}
      <div className="flex gap-12 ml-2 border-b border-gray-100">
        {[
          { id: "profile", label: "Thông tin cá nhân", icon: User },
          { id: "members", label: "Tài khoản thành viên", icon: Users },
          { id: "password", label: "Đổi mật khẩu", icon: Lock },
        ].map((t) => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} className={`pb-4 text-sm font-semibold flex items-center gap-3 transition-all relative ${activeTab === t.id ? "text-[#001F3F]" : "text-gray-400 hover:text-gray-600"}`}>
            <t.icon className="w-4 h-4" />
            {t.label}
            {activeTab === t.id && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#001F3F] animate-in slide-in-from-left-2" />}
          </button>
        ))}
      </div>

      <div className="mt-10">
        {/* --- TAB 1: THÔNG TIN CÁ NHÂN --- */}
        {activeTab === "profile" && (
          <Card className="p-10 border-none shadow-sm rounded-[32px] animate-in slide-in-from-bottom-4 bg-white">
            <div className="grid grid-cols-2 gap-x-10 gap-y-10">
              <div className="space-y-3">
                {/* Đã cập nhật: font-bold (in đậm), text-black (chữ đen), mb-2 (khoảng cách) */}
                <label className="block text-[14px] font-bold text-black ml-1 mb-2">Họ tên</label>
                <input
                  type="text"
                  defaultValue="Nguyễn Quản Lý"
                  className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-semibold text-[#001F3F] focus:ring-1 focus:ring-[#001F3F]/20 transition-all border border-transparent focus:border-gray-200"
                />
              </div>
              <div className="space-y-3">
                <label className="block text-[14px] font-bold text-black ml-1 mb-2">Số điện thoại</label>
                <input
                  type="text"
                  defaultValue="0945678910"
                  className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-semibold text-[#001F3F] focus:ring-1 focus:ring-[#001F3F]/20 transition-all border border-transparent focus:border-gray-200"
                />
              </div>
              <div className="space-y-3">
                <label className="block text-[14px] font-bold text-black ml-1 mb-2">Email</label>
                <input
                  type="email"
                  defaultValue="admin@company.com"
                  className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-semibold text-[#001F3F] focus:ring-1 focus:ring-[#001F3F]/20 transition-all border border-transparent focus:border-gray-200"
                />
              </div>
              <div className="space-y-3">
                <label className="block text-[14px] font-bold text-black ml-1 mb-2">Chức vụ</label>
                <select className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-semibold text-[#001F3F] appearance-none cursor-pointer border border-transparent focus:border-gray-200">
                  <option>Giám đốc</option>
                  <option>Quản lý</option>
                  <option>Nhân viên</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="block text-[14px] font-bold text-black ml-1 mb-2 flex items-center gap-2">
                  <Facebook className="w-4 h-4 text-gray-500" /> Facebook
                </label>
                <input type="text" className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-semibold text-[#001F3F] border border-transparent focus:border-gray-200" />
              </div>
              <div className="space-y-3">
                <label className="block text-[14px] font-bold text-black ml-1 mb-2 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-gray-500" /> Skype
                </label>
                <input type="text" className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-semibold text-[#001F3F] border border-transparent focus:border-gray-200" />
              </div>
            </div>

            <div className="mt-12 flex gap-4 border-t border-gray-50 pt-8">
              <Button variant="outline" onClick={() => handleAction("Bắt đầu chỉnh sửa...")} className="px-10 py-6 rounded-2xl border-gray-200 text-[#001F3F] font-semibold hover:bg-gray-50 transition-all">
                Chỉnh sửa thông tin
              </Button>
              <Button onClick={() => handleAction("Lưu thành công")} className="bg-[#001F3F] text-white px-10 py-6 rounded-2xl font-bold shadow-lg shadow-[#001F3F]/20 hover:bg-[#001830] transition-all">
                Lưu thông tin
              </Button>
            </div>
          </Card>
        )}

        {/* --- TAB 2: TÀI KHOẢN THÀNH VIÊN --- */}
        {activeTab === "members" && (
          <Card className="p-6 border-none shadow-sm rounded-[32px] animate-in slide-in-from-right-4 bg-white">
            <table className="w-full text-sm text-left">
              <thead className="text-black font-bold text-[14px] border-b">
                <tr>
                  <th className="px-8 py-5">Thông tin thành viên</th>
                  <th className="px-8 py-5">Vị trí</th>
                  <th className="px-8 py-5">Quyền</th>
                  <th className="px-8 py-5 text-right">Cấu hình</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {members.map((m) => (
                  <tr key={m.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-8 py-5">
                      <div className="font-semibold text-[#001F3F]">{m.name}</div>
                      <div className="text-[12px] text-gray-400 font-medium">{m.email}</div>
                    </td>
                    <td className="px-8 py-5 text-gray-600 font-medium">{m.position}</td>
                    <td className="px-8 py-5">
                      <Badge className="bg-[#001F3F]/5 text-[#001F3F] border-none px-3 py-1 font-semibold">{m.role}</Badge>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex justify-end gap-3">
                        <Button variant="ghost" size="sm" onClick={() => handleEditMember(m)} className="text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                          <Edit3 className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDeleteMember(m.id)} className="text-red-500 hover:bg-red-50 rounded-xl transition-all">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}

        {/* --- TAB 3: ĐỔI MẬT KHẨU --- */}
        {activeTab === "password" && (
          <Card className="max-w-2xl p-10 border-none shadow-sm rounded-[32px] animate-in slide-in-from-right-4 bg-white">
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="block text-[14px] font-bold text-black ml-1 mb-2">Mật khẩu hiện tại</label>
                <input type="password" placeholder="••••••••" className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-1 focus:ring-[#001F3F]/20 transition-all border border-transparent" />
              </div>
              <div className="space-y-3">
                <label className="block text-[14px] font-bold text-black ml-1 mb-2">Mật khẩu mới</label>
                <input type="password" placeholder="••••••••" className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-1 focus:ring-[#001F3F]/20 transition-all border border-transparent" />
              </div>
              <div className="space-y-3">
                <label className="block text-[14px] font-bold text-black ml-1 mb-2">Nhập lại mật khẩu mới</label>
                <input type="password" placeholder="••••••••" className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-1 focus:ring-[#001F3F]/20 transition-all border border-transparent" />
              </div>

              <label className="flex items-center gap-4 p-5 bg-gray-50 rounded-[24px] cursor-pointer hover:bg-gray-100 transition-all border border-transparent hover:border-[#001F3F]/10">
                <input type="checkbox" className="w-5 h-5 accent-[#001F3F] rounded-lg" />
                <span className="text-[14px] font-bold text-black tracking-tight">Đăng xuất tất cả tài khoản trên các thiết bị khác</span>
              </label>
            </div>

            <Button onClick={() => handleAction("Lưu thông tin thành công")} className="w-full mt-10 bg-[#001F3F] text-white py-8 rounded-[24px] font-bold text-lg shadow-xl shadow-[#001F3F]/20 hover:bg-[#001830] transition-all">
              Lưu thông tin
            </Button>
          </Card>
        )}
      </div>

      {/* --- MODAL SỬA TÀI KHOẢN --- */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#001F3F]/60 backdrop-blur-md" onClick={() => setIsEditModalOpen(false)}></div>
          <Card className="relative w-full max-w-xl bg-white rounded-[40px] p-10 shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-bold text-[#001F3F]">Sửa tài khoản thành viên</h3>
              <button onClick={() => setIsEditModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-all">
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="col-span-2 space-y-3">
                <label className="block text-[14px] font-bold text-black ml-1 mb-2">Tài khoản</label>
                <input defaultValue={editingMember?.name} className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-semibold text-[#001F3F]" />
              </div>
              <div className="space-y-3">
                <label className="block text-[14px] font-bold text-black ml-1 mb-2">Email</label>
                <input defaultValue={editingMember?.email} className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-semibold text-[#001F3F]" />
              </div>
              <div className="space-y-3">
                <label className="block text-[14px] font-bold text-black ml-1 mb-2">Số điện thoại</label>
                <input defaultValue={editingMember?.phone} className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-semibold text-[#001F3F]" />
              </div>
              <div className="space-y-3">
                <label className="block text-[14px] font-bold text-black ml-1 mb-2">Mật khẩu mới</label>
                <input type="password" placeholder="••••••••" className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-semibold text-[#001F3F]" />
              </div>
              <div className="space-y-3">
                <label className="block text-[14px] font-bold text-black ml-1 mb-2">Vị trí</label>
                <select className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-semibold text-[#001F3F]">
                  <option>Giám đốc</option>
                  <option>Quản lý</option>
                  <option>Nhân viên</option>
                </select>
              </div>
              <div className="col-span-2 space-y-4 pt-4 border-t border-gray-50">
                <label className="block text-[14px] font-bold text-black block ml-1 mb-2">Quyền quản trị</label>
                <div className="grid grid-cols-3 gap-3">
                  {["Quản trị viên", "Sửa thông tin công ty", "Đăng việc làm"].map((role) => (
                    <label
                      key={role}
                      className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-2xl text-[12px] font-bold text-center cursor-pointer hover:bg-[#001F3F]/5 transition-all border border-transparent hover:border-[#001F3F]/10 text-black"
                    >
                      <input type="radio" name="role" defaultChecked={editingMember?.role === role} className="w-4 h-4 accent-[#001F3F]" />
                      {role}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Button onClick={() => setIsEditModalOpen(false)} variant="outline" className="flex-1 py-7 rounded-2xl font-semibold border-gray-200">
                Đóng
              </Button>
              <Button
                onClick={() => {
                  handleAction("Lưu thông tin thành công");
                  setIsEditModalOpen(false);
                }}
                className="flex-[2] bg-[#001F3F] text-white py-7 rounded-2xl font-bold shadow-lg shadow-[#001F3F]/20 hover:bg-[#001830]"
              >
                Lưu thông tin
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
