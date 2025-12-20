import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Users, ArrowLeft } from "lucide-react"; // Dùng icon Users cho giảng viên

export default function LecturerLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/lecturer/home");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-6">
      <Card className="w-full max-w-md p-8 shadow-lg">
        {" "}
        {/* Shadow-lg giống code mẫu */}
        <Button variant="ghost" onClick={() => navigate("/login")} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Quay lại
        </Button>
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            {/* GIỮ NGUYÊN text-blue-600 để giống hệt style logo sinh viên */}
            <Users className="w-8 h-8 text-blue-600" />
          </div>
          {/* GIỮ NGUYÊN màu tiêu đề mặc định (đen/xám đậm) */}
          <h1 className="text-3xl font-bold mb-2">Đăng Nhập Giảng Viên</h1>
          <p className="text-gray-600">Nhập thông tin tài khoản do trường cấp</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-6">
          {/* PHẦN EMAIL - Cấu trúc y hệt */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="email" className="font-bold text-base">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              className="h-11 bg-slate-50" // Giữ nguyên bg-slate-50
              placeholder="lecturer@university.edu.vn"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* PHẦN MẬT KHẨU - Cấu trúc y hệt */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="password" className="font-bold text-base">
              Mật khẩu
            </Label>
            <Input
              id="password"
              type="password"
              className="h-11 bg-slate-50" // Giữ nguyên bg-slate-50
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <Button type="submit" className="w-full h-11 font-bold text-lg">
            {" "}
            {/* Class giống hệt button sinh viên */}
            Đăng Nhập
          </Button>
        </form>
      </Card>
    </div>
  );
}
