import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Filter, RotateCcw, FileText, Sparkles, Download, Eye, Building2 } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";

// --- MOCK DATA ---
const INITIAL_REPORTS = [
  {
    id: "SV001",
    reportId: 101, // ID để link sang trang chi tiết
    name: "Nguyễn Văn A",
    department: "CNTT",
    classId: "K15-CNTT1",
    enterprise: "FPT Software",
    reportFile: "Bao_cao_thuc_tap_Dot1.pdf",
    fileType: "pdf",
    submittedAt: "20/12/2025 - 08:30",
    score: 8.5,
    aiSummary: "Cấu trúc tốt, nội dung đầy đủ, cần bổ sung minh chứng ảnh.",
  },
  {
    id: "SV002",
    reportId: 102,
    name: "Trần Thị B",
    department: "Kinh Tế",
    classId: "K15-QTKD",
    enterprise: "VinGroup",
    reportFile: "Report_Internship_Final.docx",
    fileType: "word",
    submittedAt: "19/12/2025 - 14:15",
    score: 9.0,
    aiSummary: "Phân tích số liệu xuất sắc, trình bày logic.",
  },
  {
    id: "SV003",
    reportId: 103,
    name: "Lê Hoàng C",
    department: "CNTT",
    classId: "K15-HTTT",
    enterprise: "Viettel",
    reportFile: "Bao_cao_tong_hop.pdf",
    fileType: "pdf",
    submittedAt: "18/12/2025 - 09:00",
    score: 7.5,
    aiSummary: "Nội dung sơ sài, thiếu phần kết luận và bài học kinh nghiệm.",
  },
  {
    id: "SV004",
    reportId: 104,
    name: "Phạm Minh D",
    department: "Điện Tử",
    classId: "K14-DTVT",
    enterprise: "Samsung",
    reportFile: "Intern_Report_Samsung.pdf",
    fileType: "pdf",
    submittedAt: "20/12/2025 - 10:45",
    score: null, // Chưa chấm
    aiSummary: "Đã phân tích xong. Chờ giảng viên duyệt điểm.",
  },
  {
    id: "SV005",
    reportId: 105,
    name: "Hoàng Văn E",
    department: "Ngoại Ngữ",
    classId: "K15-NNA",
    enterprise: "ILA Vietnam",
    reportFile: "Teaching_Assistant_Report.docx",
    fileType: "word",
    submittedAt: "21/12/2025 - 11:20",
    score: 9.5,
    aiSummary: "Văn phong mạch lạc, phản ánh đúng thực tế công việc.",
  },
];

export default function LecturerReports() {
  const navigate = useNavigate();
  const [reports, setReports] = useState(INITIAL_REPORTS);

  // Bộ lọc
  const [filters, setFilters] = useState({
    department: "",
    classId: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleFilter = () => {
    let result = INITIAL_REPORTS;
    if (filters.department) {
      result = result.filter((r) => r.department.toLowerCase().includes(filters.department.toLowerCase()));
    }
    if (filters.classId) {
      result = result.filter((r) => r.classId.toLowerCase().includes(filters.classId.toLowerCase()));
    }
    setReports(result);
  };

  const handleReset = () => {
    setFilters({ department: "", classId: "" });
    setReports(INITIAL_REPORTS);
  };

  // Click vào file báo cáo -> Chuyển sang trang Grading
  const handleViewReport = (reportId: number) => {
    navigate(`/lecturer/grading/${reportId}`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-[#001F3F]">Báo Cáo & Đánh Giá</h1>
        <p className="text-gray-500">Tổng hợp báo cáo thực tập sau 1 tháng và đánh giá từ AI</p>
      </div>

      {/* --- PHẦN 1: BỘ LỌC --- */}
      <Card className="p-6 border-none shadow-sm bg-white">
        <h2 className="font-bold text-[#001F3F] mb-4 flex items-center gap-2">
          <Filter className="w-5 h-5" /> Bộ lọc tìm kiếm
        </h2>

        <div className="flex flex-col md:flex-row gap-4 items-end">
          {/* Lọc Tên Khoa */}
          <div className="w-full md:w-1/3 space-y-2">
            <label className="text-sm font-medium text-gray-700">Tên Khoa</label>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <Input name="department" placeholder="Vd: CNTT" className="pl-9" value={filters.department} onChange={handleInputChange} />
            </div>
          </div>

          {/* Lọc Mã Lớp */}
          <div className="w-full md:w-1/3 space-y-2">
            <label className="text-sm font-medium text-gray-700">Mã Lớp</label>
            <div className="relative">
              <Building2 className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <Input name="classId" placeholder="Vd: K15-CNTT1" className="pl-9" value={filters.classId} onChange={handleInputChange} />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-2 w-full md:w-auto">
            <Button onClick={handleFilter} className="bg-[#001F3F] hover:bg-[#001F3F]/90 text-white font-bold px-6">
              Lọc
            </Button>
            <Button variant="outline" onClick={handleReset} className="text-gray-600 border-gray-300 hover:bg-gray-50 flex items-center gap-2">
              <RotateCcw className="w-4 h-4" /> Làm mới
            </Button>
          </div>
        </div>
      </Card>

      {/* --- PHẦN 2: BẢNG TỔNG HỢP --- */}
      <Card className="border-none shadow-sm overflow-hidden">
        <div className="p-4 bg-gray-50 border-b">
          <span className="font-bold text-gray-700">Danh sách báo cáo ({reports.length})</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100 border-b">
              <tr>
                <th className="px-6 py-4 font-bold">Mã SV</th>
                <th className="px-6 py-4 font-bold">Họ tên sinh viên</th>
                <th className="px-6 py-4 font-bold w-1/3">Báo cáo thực tập & AI Đánh giá</th>
                <th className="px-6 py-4 font-bold">Doanh nghiệp</th>
                <th className="px-6 py-4 font-bold text-center">Thời gian nộp</th>
                <th className="px-6 py-4 font-bold text-center">Điểm</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {reports.map((item) => (
                <tr key={item.id} className="hover:bg-blue-50/20 transition-colors">
                  {/* Mã SV */}
                  <td className="px-6 py-4 font-bold text-[#001F3F] align-top pt-6">{item.id}</td>

                  {/* Họ tên */}
                  <td className="px-6 py-4 align-top pt-6">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-blue-100 text-blue-700 text-xs font-bold">{item.name.split(" ").pop()?.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <span className="font-semibold text-gray-800 block">{item.name}</span>
                        <span className="text-xs text-gray-500">{item.classId}</span>
                      </div>
                    </div>
                  </td>

                  {/* CỘT BÁO CÁO & AI (ĐÚNG YÊU CẦU) */}
                  <td className="px-6 py-4 align-top">
                    <div className="flex flex-col gap-2">
                      {/* File báo cáo */}
                      <button onClick={() => handleViewReport(item.reportId)} className="flex items-center gap-2 p-2 border border-blue-200 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors group w-fit">
                        <FileText className="w-5 h-5 text-blue-600" />
                        <span className="font-semibold text-blue-700 group-hover:underline text-sm">{item.reportFile}</span>
                      </button>

                      {/* AI Đánh giá */}
                      <div className="flex gap-2 items-start p-2 bg-purple-50 rounded-lg border border-purple-100">
                        <Sparkles className="w-4 h-4 text-purple-600 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-[10px] font-bold text-purple-700 uppercase mb-0.5">AI Nhận xét:</p>
                          <p className="text-xs text-gray-700 italic leading-snug">"{item.aiSummary}"</p>
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Doanh nghiệp */}
                  <td className="px-6 py-4 font-medium text-gray-700 align-top pt-6">{item.enterprise}</td>

                  {/* Thời gian */}
                  <td className="px-6 py-4 text-center text-gray-500 align-top pt-6">{item.submittedAt}</td>

                  {/* Điểm */}
                  <td className="px-6 py-4 text-center align-top pt-6">
                    {item.score !== null ? (
                      <Badge className="bg-green-100 text-green-700 border-none text-sm px-3 py-1">{item.score}</Badge>
                    ) : (
                      <Badge variant="outline" className="text-gray-500 border-gray-300">
                        Chưa chấm
                      </Badge>
                    )}
                  </td>
                </tr>
              ))}

              {reports.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-gray-500">
                    Không tìm thấy báo cáo nào
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
