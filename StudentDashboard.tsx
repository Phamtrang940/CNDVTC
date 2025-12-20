import { Routes, Route, Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Settings, Home, FileText, History, CheckSquare, BarChart3, Star, LogOut, GraduationCap } from "lucide-react";

// Student Pages
import StudentSettings from "./StudentSettings";
import StudentHome from "./StudentHome";
import StudentApplications from "./StudentApplications";
import StudentHistory from "./StudentHistory";
import StudentTasks from "./StudentTasks";
import StudentDashboardStats from "./StudentDashboardStats";
import StudentEvaluation from "./StudentEvaluation";

export default function StudentDashboard() {
  const location = useLocation();
  const navigate = useNavigate();

  // Đã sắp xếp lại thứ tự: Cài đặt xuống cuối cùng
  const tabs = [
    { path: "/student/home", name: "Trang Chủ", icon: Home },
    { path: "/student/applications", name: "Hồ Sơ Thực Tập", icon: FileText },
    { path: "/student/history", name: "Lịch Sử", icon: History },
    { path: "/student/tasks", name: "Nhiệm Vụ", icon: CheckSquare },
    { path: "/student/dashboard", name: "Dashboard", icon: BarChart3 },
    { path: "/student/evaluation", name: "Đánh Giá", icon: Star },
    { path: "/student/settings", name: "Cài Đặt", icon: Settings },
  ];

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#001F3F] text-white border-r border-white/10 flex flex-col fixed h-screen shadow-xl z-50">
        {/* Header Sidebar */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-2 rounded-lg">
              <GraduationCap className="w-8 h-8 text-blue-300" />
            </div>
            <div>
              <span className="text-lg font-bold block leading-tight">Smart Internship</span>
              <span className="text-xs text-gray-300">Sinh Viên</span>
            </div>
          </div>
        </div>

        {/* Menu Navigation */}
        <nav className="flex-1 p-4 overflow-y-auto space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            // Kiểm tra active (bao gồm cả route con nếu cần)
            const isActive = location.pathname === tab.path;

            return (
              <Link
                key={tab.path}
                to={tab.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "bg-white/20 text-white font-medium shadow-sm" // Active: Nền trắng mờ 20%
                    : "text-gray-300 hover:bg-white/10 hover:text-white" // Inactive: Hover sáng lên
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-blue-300" : ""}`} />
                <span>{tab.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer Sidebar (Logout) */}
        <div className="p-4 border-t border-white/10">
          <Button variant="ghost" className="w-full justify-start text-white hover:bg-red-500/20 hover:text-red-200 border border-white/20" onClick={handleLogout}>
            <LogOut className="w-5 h-5 mr-3" />
            Đăng Xuất
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-64 p-8 transition-all">
        <Routes>
          <Route path="settings" element={<StudentSettings />} />
          <Route path="home" element={<StudentHome />} />
          <Route path="applications" element={<StudentApplications />} />
          <Route path="history" element={<StudentHistory />} />
          <Route path="tasks" element={<StudentTasks />} />
          <Route path="dashboard" element={<StudentDashboardStats />} />
          <Route path="evaluation" element={<StudentEvaluation />} />
          {/* Default Route */}
          <Route path="*" element={<StudentHome />} />
        </Routes>
      </main>
    </div>
  );
}
