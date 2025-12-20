import { Routes, Route, Link, useLocation, useNavigate, Navigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { LayoutDashboard, Megaphone, FileText, ClipboardList, TrendingUp, Star, Building2, Settings, LogOut, GraduationCap } from "lucide-react";

// --- IMPORT CÁC TRANG THÀNH PHẦN ---
import BusinessStats from "./BusinessStats";
import BusinessRecruitment from "./BusinessRecruitment";
import BusinessCVManagement from "./BusinessCVManagement";
import BusinessProcess from "./BusinessProcess";
import BusinessProgress from "./BusinessProgress";
import BusinessEvaluation from "./BusinessEvaluation";
import BusinessInfo from "./BusinessInfo";
import BusinessAccount from "./BusinessAccount";

export default function BusinessDashboard() {
  const location = useLocation();
  const navigate = useNavigate();

  // Định nghĩa danh sách các tab tương tự như bên Lecturer
  const tabs = [
    { path: "/business/dashboard", name: "Dashboard", icon: LayoutDashboard },
    { path: "/business/recruitment", name: "Chiến Dịch Tuyển Dụng", icon: Megaphone },
    { path: "/business/cv", name: "Quản Lý CV", icon: FileText },
    { path: "/business/process", name: "Quy Trình Thực Tập", icon: ClipboardList },
    { path: "/business/progress", name: "Theo Dõi Tiến Độ", icon: TrendingUp },
    { path: "/business/evaluation", name: "Đánh Giá", icon: Star },
    { path: "/business/info", name: "Thông Tin Công Ty", icon: GraduationCap },
    { path: "/business/account", name: "Tài Khoản", icon: Settings },
  ];

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* --- SIDEBAR MÀU XANH NAVY --- */}
      <aside className="w-64 bg-[#001F3F] text-white border-r border-white/10 flex flex-col fixed h-screen shadow-xl z-50">
        {/* Header Sidebar */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-2 rounded-lg">
              <GraduationCap className="w-8 h-8 text-blue-300" />
            </div>
            <div>
              <span className="text-lg font-bold block leading-tight tracking-tight">Smart Internship</span>
              <span className="text-xs text-gray-300">Doanh Nghiệp</span>
            </div>
          </div>
        </div>

        {/* Menu Navigation */}
        <nav className="flex-1 p-4 overflow-y-auto space-y-1 custom-scrollbar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            // Dùng startsWith để giữ trạng thái active khi vào trang con
            const isActive = location.pathname.startsWith(tab.path);

            return (
              <Link
                key={tab.path}
                to={tab.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${isActive ? "bg-white/20 text-white font-medium shadow-sm" : "text-gray-300 hover:bg-white/10 hover:text-white"}`}
              >
                <Icon className={`w-5 h-5 transition-colors ${isActive ? "text-blue-300" : "group-hover:text-blue-200"}`} />
                <span className="text-sm">{tab.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-white/10">
          <Button variant="ghost" className="w-full justify-start text-white hover:bg-red-500/20 hover:text-red-200 border border-white/20 transition-all" onClick={handleLogout}>
            <LogOut className="w-5 h-5 mr-3" />
            Đăng Xuất
          </Button>
        </div>
      </aside>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 ml-64 min-h-screen flex flex-col">
        {/* Header Header trên cùng - Đồng nhất với Lecturer */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-end px-8 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs font-bold text-[#001F3F]">Phòng Nhân Sự</p>
              <p className="text-[10px] text-gray-500 italic">Công ty Công nghệ ABC</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-[#001F3F] text-white flex items-center justify-center font-bold shadow-sm ring-2 ring-blue-50">HR</div>
          </div>
        </header>

        {/* Nội dung thay đổi theo Route */}
        <div className="p-8 transition-all animate-in fade-in duration-500">
          <Routes>
            {/* Tự động điều hướng từ trang chủ về Dashboard */}
            <Route path="/" element={<Navigate to="dashboard" replace />} />

            <Route path="dashboard" element={<BusinessStats />} />
            <Route path="recruitment" element={<BusinessRecruitment />} />
            <Route path="cv" element={<BusinessCVManagement />} />
            <Route path="process" element={<BusinessProcess />} />
            <Route path="progress" element={<BusinessProgress />} />
            <Route path="evaluation" element={<BusinessEvaluation />} />
            <Route path="info" element={<BusinessInfo />} />
            <Route path="account" element={<BusinessAccount />} />

            {/* Fallback về trang Stats nếu sai link */}
            <Route path="*" element={<BusinessStats />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
