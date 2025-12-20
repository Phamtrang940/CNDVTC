import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { GraduationCap, ArrowLeft } from "lucide-react";

export default function StudentLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo: Navigate to student dashboard
    navigate("/student/settings");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-6">
      <Card className="w-full max-w-md p-8 shadow-lg">
        {" "}
        {/* Thêm shadow-lg cho đẹp */}
        <Button variant="ghost" onClick={() => navigate("/login")} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Quay lại
        </Button>
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <GraduationCap className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Đăng Nhập Sinh Viên</h1>
          <p className="text-gray-600">Nhập thông tin tài khoản do trường cấp</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-6">
          {/* PHẦN EMAIL - Đã thêm gap-2 để tạo khoảng cách */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="email" className="font-bold text-base">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              className="h-11 bg-slate-50" // Tăng chiều cao h-11 và thêm nền nhẹ
              placeholder="student@university.edu.vn"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* PHẦN MẬT KHẨU - Đã thêm gap-2 để tạo khoảng cách */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="password" className="font-bold text-base">
              Mật khẩu
            </Label>
            <Input
              id="password"
              type="password"
              className="h-11 bg-slate-50" // Tăng chiều cao h-11 và thêm nền nhẹ
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <Button type="submit" className="w-full h-11 font-bold text-lg">
            {" "}
            {/* Nút to hơn chút */}
            Đăng Nhập
          </Button>
        </form>
      </Card>
    </div>
  );
}
