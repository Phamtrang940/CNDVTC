import { useNavigate } from "react-router-dom";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { GraduationCap, Users, Building2, ArrowLeft } from "lucide-react";

export default function LoginSelection() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-6">
      <Card className="w-full max-w-4xl p-8">
        <div className="mb-8">
          <Button variant="ghost" onClick={() => navigate("/")} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Quay lại
          </Button>
          <h1 className="text-3xl font-bold text-center mb-2">Chọn Vai Trò Đăng Nhập</h1>
          <p className="text-center text-gray-600">Vui lòng chọn vai trò phù hợp để tiếp tục</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* 1. Thẻ Sinh Viên (Giữ nguyên) */}
          <Card className="p-8 text-center hover:shadow-xl transition-all cursor-pointer border-2 hover:border-blue-500" onClick={() => navigate("/login/student")}>
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <GraduationCap className="w-10 h-10 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Sinh Viên</h2>
            <p className="text-gray-600 mb-6">Quản lý hồ sơ thực tập và theo dõi tiến độ</p>
            <Button className="w-full">Đăng Nhập</Button>
          </Card>

          {/* 2. Thẻ Giảng Viên (Đã sửa cho giống Sinh Viên) */}
          <Card className="p-8 text-center hover:shadow-xl transition-all cursor-pointer border-2 hover:border-blue-500" onClick={() => navigate("/login/lecturer")}>
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="w-10 h-10 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Giảng Viên</h2>
            <p className="text-gray-600 mb-6">Quản lý và theo dõi sinh viên thực tập</p>
            {/* Đã xóa bg-blue-600 để về mặc định giống Sinh Viên */}
            <Button className="w-full">Đăng Nhập</Button>
          </Card>

          {/* 3. Thẻ Doanh Nghiệp (Đã sửa cho giống Sinh Viên) */}
          <Card className="p-8 text-center hover:shadow-xl transition-all cursor-pointer border-2 hover:border-blue-500" onClick={() => navigate("/login/business")}>
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Building2 className="w-10 h-10 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Doanh Nghiệp</h2>
            <p className="text-gray-600 mb-6">Quản lý tuyển dụng và thực tập sinh</p>
            {/* Đã xóa bg-blue-600 để về mặc định giống Sinh Viên */}
            <Button className="w-full">Đăng Nhập</Button>
          </Card>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-600">
            Chưa có tài khoản?{" "}
            <button onClick={() => navigate("/register/business")} className="text-blue-600 hover:underline font-semibold">
              Đăng ký ngay
            </button>
          </p>
        </div>
      </Card>
    </div>
  );
}
