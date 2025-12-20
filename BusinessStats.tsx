import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Megaphone, FileText, Users, CheckCircle2, AlertTriangle, XCircle, Eye, Calendar, Filter, ChevronRight, Briefcase } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

// --- MOCK DATA ---

// 1. Dữ liệu biểu đồ tròn (Tổng quan thực tập)
const INTERN_DATA = [
  { name: "Đang thực tập", value: 15, color: "#3b82f6" }, // Blue
  { name: "Đã hoàn thành", value: 23, color: "#22c55e" }, // Green
  { name: "Chậm tiến độ", value: 4, color: "#f97316" }, // Orange
  { name: "Đã ngừng", value: 2, color: "#ef4444" }, // Red
];

// 2. Dữ liệu danh sách chiến dịch
const CAMPAIGNS = [
  {
    id: 1,
    title: "Thực tập sinh Frontend ReactJS",
    cvCount: 45,
    date: "01/12/2025 - 31/12/2025",
    status: "active", // active: Đang tiến hành, closed: Đã kết thúc
    views: 1250,
  },
  {
    id: 2,
    title: "Thực tập sinh Marketing Content",
    cvCount: 28,
    date: "15/11/2025 - 15/12/2025",
    status: "active",
    views: 890,
  },
  {
    id: 3,
    title: "Thực tập sinh HR Assistant",
    cvCount: 60,
    date: "01/10/2025 - 30/10/2025",
    status: "closed",
    views: 2100,
  },
  {
    id: 4,
    title: "Thực tập sinh Business Analyst",
    cvCount: 15,
    date: "05/12/2025 - 05/01/2026",
    status: "active",
    views: 450,
  },
];

export default function BusinessStats() {
  const navigate = useNavigate();
  const [selectedYear, setSelectedYear] = useState("2025");

  // --- ACTIONS ---
  const handleNavigateToCampaigns = () => navigate("/business/recruitment");
  const handleNavigateToCV = () => navigate("/business/candidates");
  const handleViewCandidates = (id: number) => {
    // Chuyển sang trang ứng viên có filter theo ID chiến dịch (ví dụ)
    navigate(`/business/candidates?campaign=${id}`);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#001F3F]">Dashboard Doanh Nghiệp</h1>
        <p className="text-gray-500">Tổng quan hiệu quả tuyển dụng và quản lý thực tập</p>
      </div>

      {/* --- PHẦN 1: SỐ LIỆU CHIẾN DỊCH (2 Thẻ lớn) --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Thẻ 1: Số chiến dịch tuyển dụng */}
        <Card onClick={handleNavigateToCampaigns} className="p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer group bg-white relative overflow-hidden">
          <div className="flex items-center justify-between z-10 relative">
            <div>
              <p className="text-gray-500 font-medium mb-1 group-hover:text-[#001F3F] transition-colors">Số Chiến dịch tuyển dụng</p>
              <h3 className="text-4xl font-bold text-[#001F3F]">8</h3>
              <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                <Megaphone className="w-3 h-3" /> 3 chiến dịch đang chạy
              </p>
            </div>
            <div className="h-14 w-14 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
              <Megaphone className="w-7 h-7" />
            </div>
          </div>
          {/* Decorative Circle */}
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-purple-50 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500" />
        </Card>

        {/* Thẻ 2: Số CV ứng tuyển */}
        <Card onClick={handleNavigateToCV} className="p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer group bg-white relative overflow-hidden">
          <div className="flex items-center justify-between z-10 relative">
            <div>
              <p className="text-gray-500 font-medium mb-1 group-hover:text-[#001F3F] transition-colors">Số CV ứng tuyển</p>
              <h3 className="text-4xl font-bold text-[#001F3F]">148</h3>
              <p className="text-xs text-blue-600 mt-2 flex items-center gap-1">
                <FileText className="w-3 h-3" /> +12 CV mới hôm nay
              </p>
            </div>
            <div className="h-14 w-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
              <Users className="w-7 h-7" />
            </div>
          </div>
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-blue-50 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500" />
        </Card>
      </div>

      {/* --- PHẦN 2: DASHBOARD TỔNG QUAN THỰC TẬP (Lọc theo năm) --- */}
      <Card className="p-6 border border-gray-100 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
          <h3 className="font-bold text-[#001F3F] text-lg flex items-center gap-2">
            <Users className="w-5 h-5" /> Tổng quan Thực Tập Sinh
          </h3>

          {/* Bộ lọc Năm */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">Lọc theo năm:</span>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="border border-gray-300 rounded-md text-sm px-3 py-1.5 focus:outline-none focus:border-[#001F3F] bg-white text-[#001F3F] font-semibold cursor-pointer"
            >
              <option value="2024">2024</option>
              <option value="2025">2025</option>
              <option value="2026">2026</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* CỘT 1: BIỂU ĐỒ TRÒN (Tỷ lệ) */}
          <div className="h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={INTERN_DATA} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {INTERN_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }} itemStyle={{ color: "#001F3F", fontWeight: "bold" }} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
            {/* Text giữa biểu đồ */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-8">
              <span className="text-3xl font-bold text-[#001F3F]">44</span>
              <span className="text-xs text-gray-500">Tổng số</span>
            </div>
          </div>

          {/* CỘT 2: 4 Ô SỐ LIỆU CHI TIẾT */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {/* Đang thực tập */}
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium mb-1">Đang thực tập</p>
                <h4 className="text-2xl font-bold text-[#001F3F]">15</h4>
              </div>
              <Briefcase className="w-8 h-8 text-blue-300" />
            </div>

            {/* Đã hoàn thành */}
            <div className="p-4 rounded-xl bg-green-50 border border-green-100 flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium mb-1">Đã hoàn thành</p>
                <h4 className="text-2xl font-bold text-[#001F3F]">23</h4>
              </div>
              <CheckCircle2 className="w-8 h-8 text-green-300" />
            </div>

            {/* Chậm tiến độ */}
            <div className="p-4 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-600 font-medium mb-1">Chậm tiến độ</p>
                <h4 className="text-2xl font-bold text-[#001F3F]">4</h4>
              </div>
              <AlertTriangle className="w-8 h-8 text-orange-300" />
            </div>

            {/* Đã ngừng */}
            <div className="p-4 rounded-xl bg-red-50 border border-red-100 flex items-center justify-between">
              <div>
                <p className="text-sm text-red-600 font-medium mb-1">Đã ngừng</p>
                <h4 className="text-2xl font-bold text-[#001F3F]">2</h4>
              </div>
              <XCircle className="w-8 h-8 text-red-300" />
            </div>
          </div>
        </div>
      </Card>

      {/* --- PHẦN 3: QUẢN LÝ CHIẾN DỊCH TUYỂN DỤNG (Bảng) --- */}
      <Card className="border-none shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white">
          <h3 className="font-bold text-[#001F3F] text-lg flex items-center gap-2">
            <Megaphone className="w-5 h-5" /> Quản lý chiến dịch tuyển dụng
          </h3>
          <Button variant="outline" size="sm" onClick={handleNavigateToCampaigns} className="text-[#001F3F] border-[#001F3F]/20 hover:bg-blue-50">
            Xem tất cả
          </Button>
        </div>

        <div className="overflow-x-auto bg-white">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 font-bold w-[45%]">Tin tuyển dụng</th>
                <th className="px-6 py-4 font-bold text-center">Lượt xem</th>
                <th className="px-6 py-4 font-bold text-center">Ứng viên</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {CAMPAIGNS.map((camp) => (
                <tr key={camp.id} className="hover:bg-blue-50/20 transition-colors">
                  {/* Cột 1: Thông tin chiến dịch */}
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-base font-bold text-[#001F3F]">{camp.title}</span>
                      <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                        <span className="flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded">
                          <FileText className="w-3 h-3" /> {camp.cvCount} CV
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {camp.date}
                        </span>
                      </div>
                      <div className="mt-2">
                        {camp.status === "active" ? (
                          <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-none shadow-none font-medium px-2 py-0.5">Đang tiến hành</Badge>
                        ) : (
                          <Badge variant="secondary" className="bg-gray-200 text-gray-600 font-medium px-2 py-0.5">
                            Đã kết thúc
                          </Badge>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Cột 2: Lượt xem */}
                  <td className="px-6 py-4 text-center">
                    <div className="flex flex-col items-center gap-1">
                      <Eye className="w-5 h-5 text-gray-400" />
                      <span className="font-bold text-gray-700">{camp.views}</span>
                    </div>
                  </td>

                  {/* Cột 3: Ứng viên (Button Chi tiết) */}
                  <td className="px-6 py-4 text-center">
                    <Button size="sm" variant="outline" className="text-[#001F3F] border-[#001F3F]/30 hover:bg-[#001F3F] hover:text-white transition-all gap-1 h-8" onClick={() => handleViewCandidates(camp.id)}>
                      Chi tiết <ChevronRight className="w-3 h-3" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
