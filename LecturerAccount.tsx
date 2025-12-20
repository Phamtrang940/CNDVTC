import { useState } from "react";
import { User, Mail, Briefcase, Building2, Camera, Lock, Bell, Save, AlertCircle } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Switch } from "../../components/ui/switch";
import { toast } from "sonner";

export default function LecturerAccount() {
  // --- MOCK DATA ---
  const profile = {
    name: "Nguyễn Văn Giảng",
    department: "Công Nghệ Thông Tin",
    email: "giang.nguyen@uni.edu.vn",
    title: "Giảng viên chính",
    // Đã bỏ link ảnh để nó hiện Fallback chữ G
    avatar: "",
  };

  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const [notifications, setNotifications] = useState({
    emailAlert: true,
    browserPush: true,
    weeklyReport: false,
  });

  const handlePassChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  const handleAvatarChange = () => {
    toast.info("Chức năng thay đổi ảnh đại diện sẽ được cập nhật sau.");
  };

  const handleSavePassword = () => {
    if (!passwords.current || !passwords.new || !passwords.confirm) {
      toast.error("Vui lòng nhập đầy đủ các trường mật khẩu.");
      return;
    }
    if (passwords.current !== "123456") {
      toast.error("Mật khẩu cũ không chính xác!");
      return;
    }
    if (passwords.new !== passwords.confirm) {
      toast.error("Mật khẩu xác nhận không khớp!");
      return;
    }
    toast.success("Thông tin đã được cập nhập thành công.", {
      description: "Mật khẩu của bạn đã được thay đổi.",
    });
    setPasswords({ current: "", new: "", confirm: "" });
  };

  const handleSaveNotifications = () => {
    toast.success("Thông tin đã được cập nhập thành công.", {
      description: "Cấu hình thông báo đã được lưu.",
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div>
        <h1 className="text-2xl font-bold text-[#001F3F]">Tài Khoản Cá Nhân</h1>
        <p className="text-gray-500">Quản lý thông tin hồ sơ và bảo mật</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* --- CỘT TRÁI: THÔNG TIN CÁ NHÂN --- */}
        <div className="space-y-6">
          <Card className="p-6 border-none shadow-md flex flex-col items-center text-center bg-white">
            {/* Avatar chữ G */}
            <div className="relative group cursor-pointer" onClick={handleAvatarChange}>
              <Avatar className="w-32 h-32 border-4 border-white shadow-lg bg-[#001F3F]">
                {/* Nếu có link ảnh thì hiện ảnh, không thì hiện chữ G */}
                {profile.avatar && <AvatarImage src={profile.avatar} />}
                <AvatarFallback className="text-5xl font-bold bg-[#001F3F] text-white">G</AvatarFallback>
              </Avatar>
              <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="w-8 h-8 text-white" />
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-3">Nhấp vào ảnh để thay đổi</p>

            <div className="mt-6 w-full space-y-4 text-left">
              <div>
                <Label className="text-gray-500 text-xs uppercase font-bold">Họ và tên</Label>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100 mt-1">
                  <User className="w-4 h-4 text-[#001F3F]" />
                  <span className="font-semibold text-[#001F3F]">{profile.name}</span>
                </div>
              </div>

              <div>
                <Label className="text-gray-500 text-xs uppercase font-bold">Email</Label>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100 mt-1">
                  <Mail className="w-4 h-4 text-[#001F3F]" />
                  <span className="font-medium text-gray-700">{profile.email}</span>
                </div>
              </div>

              <div>
                <Label className="text-gray-500 text-xs uppercase font-bold">Khoa</Label>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100 mt-1">
                  <Building2 className="w-4 h-4 text-[#001F3F]" />
                  <span className="font-medium text-gray-700">{profile.department}</span>
                </div>
              </div>

              <div>
                <Label className="text-gray-500 text-xs uppercase font-bold">Chức danh</Label>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100 mt-1">
                  <Briefcase className="w-4 h-4 text-[#001F3F]" />
                  <span className="font-medium text-gray-700">{profile.title}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 p-3 bg-blue-50 text-blue-800 text-xs rounded flex items-start gap-2 border border-blue-100">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>Các thông tin trên được đồng bộ từ hệ thống đào tạo. Liên hệ Admin nếu cần chỉnh sửa.</span>
            </div>
          </Card>
        </div>

        {/* --- CỘT PHẢI: BẢO MẬT & CÀI ĐẶT --- */}
        <div className="lg:col-span-2 space-y-6">
          {/* Đổi Mật Khẩu */}
          <Card className="p-6 border-none shadow-sm">
            <h3 className="font-bold text-[#001F3F] flex items-center gap-2 mb-6 border-b border-gray-100 pb-3 text-lg">
              <Lock className="w-5 h-5" /> Đổi Mật Khẩu
            </h3>

            <div className="space-y-5 max-w-lg">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-gray-700">
                  Mật khẩu hiện tại <span className="text-red-500">*</span>
                </Label>
                <Input type="password" name="current" placeholder="••••••" value={passwords.current} onChange={handlePassChange} className="border-gray-300 focus-visible:ring-[#001F3F]" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-gray-700">
                    Mật khẩu mới <span className="text-red-500">*</span>
                  </Label>
                  <Input type="password" name="new" placeholder="Nhập mật khẩu mới" value={passwords.new} onChange={handlePassChange} className="border-gray-300 focus-visible:ring-[#001F3F]" />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-gray-700">
                    Xác nhận mật khẩu <span className="text-red-500">*</span>
                  </Label>
                  <Input type="password" name="confirm" placeholder="Nhập lại mật khẩu mới" value={passwords.confirm} onChange={handlePassChange} className="border-gray-300 focus-visible:ring-[#001F3F]" />
                </div>
              </div>

              <div className="pt-3">
                <Button onClick={handleSavePassword} className="bg-[#001F3F] hover:bg-[#001F3F]/90 text-white font-semibold px-6">
                  <Save className="w-4 h-4 mr-2" /> Lưu mật khẩu
                </Button>
              </div>
            </div>
          </Card>

          {/* Tùy Chọn Thông Báo */}
          <Card className="p-6 border-none shadow-sm">
            <h3 className="font-bold text-[#001F3F] flex items-center gap-2 mb-6 border-b border-gray-100 pb-3 text-lg">
              <Bell className="w-5 h-5" /> Tùy Chọn Thông Báo
            </h3>

            <div className="space-y-6 px-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-800 text-sm">Thông báo qua Email</p>
                  <p className="text-xs text-gray-500 mt-1">Nhận email khi sinh viên nộp báo cáo.</p>
                </div>
                <Switch checked={notifications.emailAlert} onCheckedChange={(v) => setNotifications({ ...notifications, emailAlert: v })} />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-800 text-sm">Thông báo trình duyệt</p>
                  <p className="text-xs text-gray-500 mt-1">Hiển thị popup góc màn hình khi có tin mới.</p>
                </div>
                <Switch checked={notifications.browserPush} onCheckedChange={(v) => setNotifications({ ...notifications, browserPush: v })} />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-800 text-sm">Báo cáo tổng hợp tuần</p>
                  <p className="text-xs text-gray-500 mt-1">Nhận thống kê tình hình sinh viên vào mỗi thứ Hai.</p>
                </div>
                <Switch checked={notifications.weeklyReport} onCheckedChange={(v) => setNotifications({ ...notifications, weeklyReport: v })} />
              </div>

              <div className="pt-5 border-t border-gray-100">
                <Button onClick={handleSaveNotifications} variant="outline" className="border-[#001F3F] text-[#001F3F] hover:bg-[#001F3F]/10 font-semibold">
                  <Save className="w-4 h-4 mr-2" /> Lưu cài đặt
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
