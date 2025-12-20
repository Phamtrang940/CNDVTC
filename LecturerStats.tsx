import { useState } from "react";
import { Users, Building2, CheckCircle2, FileText, TrendingUp, AlertTriangle, Clock, Award, MoreHorizontal, ChevronRight, X, Trophy, Medal } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { toast } from "sonner"; // Thư viện thông báo

// --- DỮ LIỆU MẪU ---
const MAJOR_SCORES = [
  { name: "CNTT", score: 8.5 },
  { name: "Kinh Tế", score: 8.2 },
  { name: "Điện Tử", score: 7.8 },
  { name: "Ngôn Ngữ", score: 9.0 },
  { name: "Du Lịch", score: 8.4 },
];

const RECENT_ACTIVITIES = [
  { id: 1, student: "Nguyễn Văn A", action: "đã nộp báo cáo tuần 5", time: "10 phút trước" },
  { id: 2, student: "Trần Thị B", action: "cập nhật doanh nghiệp", time: "1 giờ trước" },
  { id: 3, student: "Lê Hoàng C", action: "hoàn thành nhiệm vụ", time: "2 giờ trước" },
  { id: 4, student: "Phạm Minh D", action: "bị cảnh báo tiến độ", time: "1 ngày trước" },
];

// Dữ liệu Top 10 sinh viên cho Bảng xếp hạng
const TOP_10_STUDENTS = [
  { id: 1, name: "Hoàng Văn E", major: "Ngôn Ngữ Anh", gpa: 9.8, company: "ILA Vietnam" },
  { id: 2, name: "Đỗ Thị F", major: "Kế Toán", gpa: 9.5, company: "Deloitte" },
  { id: 3, name: "Phan Thị M", major: "Mỹ Thuật", gpa: 9.3, company: "Arena Multimedia" },
  { id: 4, name: "Lê Văn H", major: "CNTT", gpa: 9.1, company: "FPT Software" },
  { id: 5, name: "Nguyễn Thị K", major: "Kinh Tế", gpa: 9.0, company: "VinGroup" },
  { id: 6, name: "Phạm Văn L", major: "Điện Tử", gpa: 8.9, company: "Samsung R&D" },
  { id: 7, name: "Trần Văn N", major: "Du Lịch", gpa: 8.8, company: "Saigontourist" },
  { id: 8, name: "Vũ Thị P", major: "Marketing", gpa: 8.7, company: "Shopee" },
  { id: 9, name: "Đặng Văn Q", major: "Luật", gpa: 8.6, company: "VILAF" },
  { id: 10, name: "Bùi Thị S", major: "CNTT", gpa: 8.5, company: "VNG Corp" },
];

// Lấy 3 sinh viên đầu để hiện ở Widget nhỏ
const TOP_3_STUDENTS = TOP_10_STUDENTS.slice(0, 3);

const WARNING_STUDENTS = [
  { id: 1, name: "Vũ Văn G", error: "Chưa nộp báo cáo 2 tuần" },
  { id: 2, name: "Trịnh Văn L", error: "Điểm đánh giá thấp (<5.0)" },
  { id: 3, name: "Lý Thị K", error: "Chưa cập nhật doanh nghiệp" },
];

export default function LecturerStats() {
  // State quản lý việc hiển thị Modal Bảng Xếp Hạng
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  // Hàm xử lý khi bấm nút Nhắc nhở
  const handleRemind = (studentName: string) => {
    toast.success(`Đã gửi nhắc nhở đến sinh viên ${studentName}!`, {
      description: "Hệ thống đã gửi email và thông báo đẩy.",
      duration: 3000,
    });
  };

  const statsCards = [
    { label: "Sinh viên quản lý", value: 42, icon: Users },
    { label: "Doanh nghiệp", value: 28, icon: Building2 },
    { label: "Hoàn thành", value: "85%", icon: CheckCircle2 },
    { label: "Báo cáo đã nộp", value: 156, icon: FileText },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#001F3F]">Dashboard Tổng Quan</h1>
          <p className="text-gray-500">Thống kê dữ liệu thực tập</p>
        </div>
        <Button variant="outline" className="border-[#001F3F] text-[#001F3F] hover:bg-[#001F3F] hover:text-white transition-colors">
          Xuất báo cáo
        </Button>
      </div>

      {/* --- 1. CÁC THẺ CHỈ SỐ --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((item, index) => (
          <Card key={index} className="p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all bg-white group cursor-default">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium text-gray-500 group-hover:text-[#001F3F] transition-colors">{item.label}</span>
                <span className="text-3xl font-bold text-[#001F3F]">{item.value}</span>
              </div>
              <div className="h-12 w-12 rounded-xl bg-[#001F3F]/5 flex items-center justify-center text-[#001F3F] group-hover:bg-[#001F3F] group-hover:text-white transition-all duration-300">
                <item.icon className="w-6 h-6" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* --- 2. BIỂU ĐỒ --- */}
        <Card className="lg:col-span-2 p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-[#001F3F] flex items-center gap-2 text-lg">
              <TrendingUp className="w-5 h-5 text-blue-600" /> Điểm trung bình theo Ngành
            </h3>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MAJOR_SCORES}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#6b7280", fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} domain={[0, 10]} tick={{ fill: "#6b7280", fontSize: 12 }} />
                <Tooltip cursor={{ fill: "#f8fafc" }} contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }} />
                <Bar dataKey="score" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* --- 3. TOP SINH VIÊN (Widget Top 3) --- */}
        <Card className="p-0 border border-gray-100 shadow-sm bg-white flex flex-col h-full">
          <div className="p-6 border-b border-gray-100 pb-4">
            <h3 className="font-bold text-[#001F3F] flex items-center gap-2 text-lg">
              <Award className="w-6 h-6 text-yellow-500" /> Top Sinh Viên
            </h3>
            <p className="text-xs text-gray-500 mt-1">Xếp hạng theo GPA thực tập</p>
          </div>

          <div className="p-4 space-y-3 flex-1">
            {TOP_3_STUDENTS.map((student, idx) => (
              <div key={idx} className="flex items-center gap-4 p-3 rounded-lg border border-gray-100 bg-gray-50/50 hover:bg-blue-50 transition-colors cursor-pointer group">
                <div
                  className={`
                    w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-sm
                    ${idx === 0 ? "bg-yellow-100 text-yellow-700" : idx === 1 ? "bg-gray-200 text-gray-700" : "bg-orange-100 text-orange-800"}
                `}
                >
                  {idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm text-[#001F3F] truncate group-hover:text-blue-700">{student.name}</p>
                  <p className="text-xs text-gray-500 truncate">{student.company}</p>
                </div>
                <div className="text-right">
                  <span className="block font-bold text-[#001F3F] text-lg">{student.gpa}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-gray-100">
            {/* SỰ KIỆN: Bấm vào đây để mở Modal Top 10 */}
            <Button variant="ghost" className="w-full text-sm text-[#001F3F] hover:bg-blue-50 justify-center" onClick={() => setShowLeaderboard(true)}>
              Xem bảng xếp hạng <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* --- 4. HOẠT ĐỘNG GẦN ĐÂY --- */}
        <Card className="p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-[#001F3F] flex items-center gap-2">
              <Clock className="w-5 h-5 text-gray-500" /> Hoạt động gần đây
            </h3>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="w-4 h-4 text-gray-400" />
            </Button>
          </div>
          <div className="space-y-6">
            {RECENT_ACTIVITIES.map((act, idx) => (
              <div key={idx} className="flex gap-4 items-start relative">
                {idx !== RECENT_ACTIVITIES.length - 1 && <div className="absolute left-[5px] top-6 bottom-[-24px] w-[2px] bg-gray-100"></div>}
                <div className="w-2.5 h-2.5 rounded-full bg-[#001F3F] mt-1.5 shrink-0 z-10 ring-4 ring-white"></div>
                <div>
                  <p className="text-sm text-gray-800 leading-snug">
                    <span className="font-semibold text-[#001F3F]">{act.student}</span> {act.action}
                  </p>
                  <p className="text-xs text-gray-400 mt-1 font-medium">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* --- 5. DANH SÁCH CẢNH BÁO --- */}
        <Card className="p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-[#001F3F] flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-500" /> Cần chú ý
            </h3>
            <Badge variant="outline" className="text-red-600 border-red-200 bg-red-50 px-2 py-0.5">
              {WARNING_STUDENTS.length}
            </Badge>
          </div>
          <div className="space-y-3">
            {WARNING_STUDENTS.map((std, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 bg-red-50/30 hover:bg-red-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold text-xs shrink-0">!</div>
                  <div>
                    <p className="font-semibold text-sm text-gray-900">{std.name}</p>
                    <p className="text-xs text-red-500 font-medium">{std.error}</p>
                  </div>
                </div>
                {/* SỰ KIỆN: Bấm vào đây để hiện thông báo Nhắc nhở */}
                <Button size="sm" variant="outline" className="text-xs text-red-600 border-red-200 hover:bg-red-100 h-8" onClick={() => handleRemind(std.name)}>
                  Nhắc nhở
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* --- MODAL BẢNG XẾP HẠNG TOP 10 --- */}
      {showLeaderboard && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="bg-[#001F3F] p-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <Trophy className="w-6 h-6 text-yellow-400" />
                <div>
                  <h2 className="text-lg font-bold">Bảng Xếp Hạng Top 10</h2>
                  <p className="text-xs text-blue-200">Sinh viên có thành tích thực tập xuất sắc nhất</p>
                </div>
              </div>
              <button onClick={() => setShowLeaderboard(false)} className="p-1 hover:bg-white/20 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-0 max-h-[70vh] overflow-y-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-500 uppercase bg-gray-50 font-bold border-b sticky top-0">
                  <tr>
                    <th className="px-6 py-4 text-center w-16">Hạng</th>
                    <th className="px-6 py-4">Sinh Viên</th>
                    <th className="px-6 py-4">Doanh Nghiệp</th>
                    <th className="px-6 py-4 text-right">Điểm GPA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {TOP_10_STUDENTS.map((std, idx) => (
                    <tr key={std.id} className="hover:bg-blue-50/30 transition-colors">
                      <td className="px-6 py-4 text-center">
                        {idx < 3 ? (
                          <div className={`mx-auto w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${idx === 0 ? "bg-yellow-100 text-yellow-700" : idx === 1 ? "bg-gray-200 text-gray-700" : "bg-orange-100 text-orange-800"}`}>
                            {idx + 1}
                          </div>
                        ) : (
                          <span className="font-bold text-gray-500">#{idx + 1}</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8 border border-gray-100">
                            <AvatarFallback className="bg-blue-50 text-blue-700 font-bold text-xs">{std.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <span className="font-semibold text-[#001F3F]">{std.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{std.company}</td>
                      <td className="px-6 py-4 text-right">
                        <Badge className={`${idx < 3 ? "bg-[#001F3F]" : "bg-gray-100 text-gray-700 hover:bg-gray-200"} font-bold`}>{std.gpa}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 border-t bg-gray-50 flex justify-end">
              <Button onClick={() => setShowLeaderboard(false)} variant="outline">
                Đóng
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
