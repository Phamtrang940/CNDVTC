import { Routes, Route, Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Home, Users, TrendingUp, FileText, BarChart3, Settings, LogOut, GraduationCap } from "lucide-react";

// --- IMPORT CÁC FILE CON ---
import LecturerHome from "./LecturerHome";
import LecturerGrading from "./LecturerGrading";
import LecturerStudents from "./LecturerStudents";
import LecturerProgress from "./LecturerProgress";
import LecturerReports from "./LecturerReports";
import LecturerStats from "./LecturerStats"; // QUAN TRỌNG: Import đúng tên file bạn đã đặt
import LecturerAccount from "./LecturerAccount";

export default function LecturerDashboard() {
  const location = useLocation();
  const navigate = useNavigate();

  const tabs = [
    { path: "/lecturer/home", name: "Trang Chủ", icon: Home },
    { path: "/lecturer/students", name: "Danh Sách Sinh Viên", icon: Users },
    { path: "/lecturer/progress", name: "Theo Dõi Tiến Độ", icon: TrendingUp },
    { path: "/lecturer/reports", name: "Báo Cáo", icon: FileText },
    { path: "/lecturer/dashboard", name: "Dashboard", icon: BarChart3 }, // Link này dẫn tới path="dashboard" ở dưới
    { path: "/lecturer/account", name: "Tài Khoản", icon: Settings },
  ];

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#001F3F] text-white border-r border-white/10 flex flex-col fixed h-screen shadow-xl z-50">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-2 rounded-lg">
              <GraduationCap className="w-8 h-8 text-blue-300" />
            </div>
            <div>
              <span className="text-lg font-bold block leading-tight">Smart Internship</span>
              <span className="text-xs text-gray-300">Giảng Viên</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = location.pathname.startsWith(tab.path);
            return (
              <Link key={tab.path} to={tab.path} className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive ? "bg-white/20 text-white font-medium shadow-sm" : "text-gray-300 hover:bg-white/10 hover:text-white"}`}>
                <Icon className={`w-5 h-5 ${isActive ? "text-blue-300" : ""}`} />
                <span>{tab.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <Button variant="ghost" className="w-full justify-start text-white hover:bg-red-500/20 hover:text-red-200 border border-white/20" onClick={handleLogout}>
            <LogOut className="w-5 h-5 mr-3" />
            Đăng Xuất
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8 transition-all">
        <Routes>
          <Route path="home" element={<LecturerHome />} />
          <Route path="grading/:id" element={<LecturerGrading />} />
          <Route path="students" element={<LecturerStudents />} />
          <Route path="progress" element={<LecturerProgress />} />
          <Route path="reports" element={<LecturerReports />} />

          {/* QUAN TRỌNG: Dòng này định nghĩa nội dung cho trang Dashboard */}
          <Route path="dashboard" element={<LecturerStats />} />
          <Route path="account" element={<LecturerAccount />} />

          {/* Fallback về Home nếu không tìm thấy trang */}
          <Route path="*" element={<LecturerHome />} />
        </Routes>
      </main>
    </div>
  );
}
