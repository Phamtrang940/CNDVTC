import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Building2, ArrowLeft } from "lucide-react";

export default function BusinessLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/business/dashboard");
  };

  return (
    // Dùng gradient Blue/Indigo giống hệt Student/Lecturer
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-6">
      <Card className="w-full max-w-md p-8 shadow-lg">
        <Button variant="ghost" onClick={() => navigate("/login")} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Quay lại
        </Button>

        <div className="text-center mb-8">
          {/* Logo style: Tròn xanh nhạt, Icon xanh đậm */}
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Building2 className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Đăng Nhập Doanh Nghiệp</h1>
          <p className="text-gray-600">Nhập thông tin tài khoản của bạn</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          {/* Email: Cấu trúc flex-col, gap-2, label bold, input h-11 */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="email" className="font-bold text-base">
              Email
            </Label>
            <Input id="email" type="email" className="h-11 bg-slate-50" placeholder="contact@company.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          {/* Password: Tương tự */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="password" className="font-bold text-base">
              Mật khẩu
            </Label>
            <Input id="password" type="password" className="h-11 bg-slate-50" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          {/* Nút đăng nhập: h-11, font-bold, text-lg */}
          <Button type="submit" className="w-full h-11 font-bold text-lg">
            Đăng Nhập
          </Button>

          {/* Phần đăng ký giữ lại logic nhưng đổi màu link sang xanh */}
          <div className="text-center pt-4 border-t">
            <p className="text-sm text-gray-600">
              Chưa có tài khoản?{" "}
              <button type="button" onClick={() => navigate("/register/business")} className="text-blue-600 hover:underline font-semibold">
                Đăng ký ngay
              </button>
            </p>
          </div>
        </form>
      </Card>
    </div>
  );
}
