import { useState, useRef } from "react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { QrCode, User, Upload, Lock } from "lucide-react";
import { toast } from "sonner";

export default function StudentSettings() {
  // 1. Thông tin CỐ ĐỊNH
  const [fixedInfo] = useState({
    fullName: "Nguyễn Văn A",
    studentId: "SV20210001",
    university: "Học viện Ngân hàng",
    faculty: "Khoa Công Nghệ Thông Tin và Kinh Tế Số",
    gpa: "3.5",
    email: "nguyenvana@university.edu.vn",
    phoneNumber: "0987654321",
  });

  // 2. Thông tin CÓ THỂ CHỈNH SỬA
  const [newPassword, setNewPassword] = useState("");
  const [avatarPreview, setAvatarPreview] = useState<string>("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error("File quá lớn! Vui lòng chọn ảnh dưới 2MB.");
        return;
      }
      const imageUrl = URL.createObjectURL(file);
      setAvatarPreview(imageUrl);
      toast.info("Đã chọn ảnh mới. Hãy bấm Lưu để cập nhật.");
    }
  };

  const handleSave = () => {
    if (!newPassword && !avatarPreview) {
      toast.warning("Bạn chưa thay đổi thông tin nào.");
      return;
    }
    setNewPassword("");
    toast.success("Cập nhật thành công!");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-[#001F3F]">Cài Đặt Tài Khoản</h1>
        <p className="text-gray-600 mt-2">Quản lý thông tin cá nhân và mã QR của bạn</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Cột trái: Form thông tin */}
        <Card className="lg:col-span-2 p-6 shadow-sm">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-[#001F3F]">
            <User className="w-5 h-5" />
            Thông Tin Cá Nhân
          </h2>

          <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-100">
            <Avatar className="w-24 h-24 border-2 border-gray-100">
              <AvatarImage src={avatarPreview} className="object-cover" />
              {/* Sửa background fallback thành màu nhạt của theme mới */}
              <AvatarFallback className="text-2xl bg-[#001F3F]/10 text-[#001F3F]">{fixedInfo.fullName.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <input type="file" ref={fileInputRef} className="hidden" accept="image/png, image/jpeg" onChange={handleImageChange} />
              <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()} className="flex items-center gap-2 border-gray-300 text-[#001F3F] hover:bg-[#001F3F]/5">
                <Upload className="w-4 h-4" />
                Đổi Ảnh Đại Diện
              </Button>
              <p className="text-xs text-gray-500 mt-2">Định dạng JPG, PNG. Tối đa 2MB</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Các trường Read-only giữ nguyên style xám nhẹ */}
            <div className="space-y-2">
              <Label className="text-gray-500">Họ Tên</Label>
              <Input value={fixedInfo.fullName} disabled className="bg-slate-50 border-slate-200 text-slate-700 font-medium" />
            </div>
            <div className="space-y-2">
              <Label className="text-gray-500">Mã Sinh Viên</Label>
              <Input value={fixedInfo.studentId} disabled className="bg-slate-50 border-slate-200 text-slate-700 font-medium" />
            </div>
            <div className="space-y-2">
              <Label className="text-gray-500">Trường</Label>
              <Input value={fixedInfo.university} disabled className="bg-slate-50 border-slate-200 text-slate-700" />
            </div>
            <div className="space-y-2">
              <Label className="text-gray-500">Khoa/Ngành</Label>
              <Input value={fixedInfo.faculty} disabled className="bg-slate-50 border-slate-200 text-slate-700" />
            </div>
            <div className="space-y-2">
              <Label className="text-gray-500">GPA Tích Lũy</Label>
              <Input value={fixedInfo.gpa} disabled className="bg-slate-50 border-slate-200 text-slate-700" />
            </div>
            <div className="space-y-2">
              <Label className="text-gray-500">Email</Label>
              <Input value={fixedInfo.email} disabled className="bg-slate-50 border-slate-200 text-slate-700" />
            </div>
            <div className="space-y-2">
              <Label className="text-gray-500">Số Điện Thoại</Label>
              <Input value={fixedInfo.phoneNumber} disabled className="bg-slate-50 border-slate-200 text-slate-700" />
            </div>

            {/* SỬA LỖI Ở ĐÂY: Input mật khẩu thêm border rõ ràng */}
            <div className="md:col-span-2 pt-4 border-t border-gray-100">
              <Label htmlFor="password" className="font-bold text-[#001F3F] flex items-center gap-2 mb-2">
                <Lock className="w-4 h-4" />
                Đổi Mật Khẩu
              </Label>
              <Input
                id="password"
                type="password"
                // Thêm border-gray-300 và focus ring màu theme mới
                className="bg-white border border-gray-300 focus:border-[#001F3F] focus:ring-[#001F3F]"
                placeholder="Nhập mật khẩu mới (nếu muốn thay đổi)"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            {/* Nút Lưu với màu chủ đạo mới */}
            <Button onClick={handleSave} size="lg" className="px-8 font-bold bg-[#001F3F] hover:bg-[#001F3F]/90 text-white">
              Lưu Thay Đổi
            </Button>
          </div>
        </Card>

        {/* Cột phải: QR Code */}
        <Card className="p-6 h-fit shadow-sm sticky top-6">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-[#001F3F]">
            <QrCode className="w-5 h-5" />
            Mã QR Cá Nhân
          </h2>

          {/* Cập nhật màu viền và hiệu ứng hover */}
          <div className="bg-white border-2 border-dashed border-[#001F3F]/20 rounded-xl p-8 mb-6 flex flex-col items-center justify-center gap-4 group hover:border-[#001F3F] transition-colors">
            <div className="relative">
              {/* Glow effect màu theme mới */}
              <div className="absolute inset-0 bg-[#001F3F] blur-xl opacity-20 rounded-full"></div>
              <QrCode className="w-32 h-32 text-[#001F3F] relative z-10" />
            </div>
            <div className="text-center">
              <p className="font-bold text-lg text-[#001F3F]">{fixedInfo.fullName}</p>
              <p className="text-sm text-gray-500">{fixedInfo.studentId}</p>
            </div>
          </div>

          <div className="bg-[#001F3F]/5 p-4 rounded-lg mb-6">
            <p className="text-sm text-[#001F3F] text-center">
              Mã QR này chứa hash định danh của bạn trên <strong>Blockchain</strong>. Dùng để điểm danh hoặc xác thực thực tập.
            </p>
          </div>

          <Button variant="outline" className="w-full font-semibold border-[#001F3F]/30 hover:bg-[#001F3F]/5 text-[#001F3F]">
            Tải Mã QR
          </Button>
        </Card>
      </div>
    </div>
  );
}
