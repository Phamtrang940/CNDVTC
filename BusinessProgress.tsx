import { useState } from "react";
import { TrendingUp, Search, Eye, ChevronLeft, CheckCircle, MessageSquare, FileText, ExternalLink } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";

// --- DỮ LIỆU MẪU SINH VIÊN ĐANG THỰC TẬP ---
// --- DỮ LIỆU MẪU SINH VIÊN THỰC TẬP (15 NGƯỜI) ---
const INTERNS = [
  { id: "TTS-001", name: "Nguyễn Văn A", school: "ĐH Bách Khoa", position: "Frontend ReactJS" },
  { id: "TTS-002", name: "Trần Thị B", school: "ĐH Kinh tế Quốc dân", position: "Marketing Content" },
  { id: "TTS-003", name: "Lê Hoàng C", school: "ĐH FPT", position: "Business Analyst" },
  { id: "TTS-004", name: "Phạm Minh D", school: "ĐH Công nghệ - ĐHQGHN", position: "Frontend ReactJS" },
  { id: "TTS-005", name: "Vũ Phương E", school: "ĐH Ngoại thương", position: "Business Analyst" },
  { id: "TTS-006", name: "Đỗ Thùy L", school: "ĐH Kinh tế TP.HCM", position: "Marketing Content" },
  { id: "TTS-007", name: "Hoàng Gia B", school: "Học viện Bưu chính", position: "Frontend ReactJS" },
  { id: "TTS-008", name: "Đặng Thu T", school: "ĐH Thủy lợi", position: "Marketing Content" },
  { id: "TTS-009", name: "Lý Hải Đ", school: "ĐH Giao thông", position: "Business Analyst" },
  { id: "TTS-010", name: "Ngô Chí C", school: "ĐH Công nghiệp", position: "Frontend ReactJS" },
  { id: "TTS-011", name: "Nguyễn Mỹ T", school: "Học viện Báo chí", position: "Marketing Content" },
  { id: "TTS-012", name: "Bùi Anh T", school: "ĐH Thương mại", position: "Business Analyst" },
  { id: "TTS-013", name: "Vũ Cát T", school: "ĐH Sư phạm Kỹ thuật", position: "Frontend ReactJS" },
  { id: "TTS-014", name: "Phan Mạnh Q", school: "ĐH RMIT", position: "Business Analyst" },
  { id: "TTS-015", name: "Nguyễn Khoa T", school: "ĐH Hoa Sen", position: "Marketing Content" },
];

// --- DỮ LIỆU NHIỆM VỤ CHI TIẾT CỦA 1 SINH VIÊN ---
const TASK_DETAILS = [
  { task: "Thiết lập môi trường React", progress: 100, evidence: "github.com/intern/project-1", note: "Làm tốt, đúng hạn" },
  { task: "Viết Unit Test cho Module Login", progress: 80, evidence: "Bao-cao-test.pdf", note: "Cần bổ sung thêm case lỗi" },
];

export default function BusinessProgress() {
  const [view, setView] = useState("list"); // list, detail
  const [selectedIntern, setSelectedIntern] = useState<any>(null);

  // --- MÀN HÌNH 1: BẢNG TỔNG HỢP TIẾN ĐỘ ---
  if (view === "list") {
    return (
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-[#001F3F]">Theo dõi tiến độ</h2>
        </div>

        <Card className="p-4 border-none shadow-sm">
          <div className="relative w-full max-w-sm mb-6">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input type="text" placeholder="Tìm tên sinh viên..." className="pl-9 w-full p-2 border rounded-md text-sm outline-none" />
          </div>

          <div className="overflow-x-auto rounded-lg border border-gray-100">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#001F3F]/5 text-[#001F3F] font-bold border-b">
                <tr>
                  <th className="px-6 py-4">Mã TTS</th>
                  <th className="px-6 py-4">Tên thực tập sinh</th>
                  <th className="px-6 py-4">Trường Đại học</th>
                  <th className="px-6 py-4">Vị trí thực tập</th>
                  <th className="px-6 py-4 text-center">Quá trình</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {INTERNS.map((intern) => (
                  <tr key={intern.id} className="hover:bg-blue-50/20 transition-colors">
                    <td className="px-6 py-4 font-mono font-bold text-[#001F3F]">{intern.id}</td>
                    <td className="px-6 py-4 font-medium">{intern.name}</td>
                    <td className="px-6 py-4 text-gray-600">{intern.school}</td>
                    <td className="px-6 py-4">
                      <Badge variant="outline" className="border-[#001F3F] text-[#001F3F]">
                        {intern.position}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-blue-600"
                        onClick={() => {
                          setSelectedIntern(intern);
                          setView("detail");
                        }}
                      >
                        Chi tiết <ChevronLeft className="w-4 h-4 ml-1 rotate-180" />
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

  // --- MÀN HÌNH 2: CHI TIẾT QUY TRÌNH THỰC TẬP ---
  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={() => setView("list")} className="text-gray-500">
          <ChevronLeft className="mr-2 w-4 h-4" /> Quay lại Theo dõi tiến độ
        </Button>
        <div className="text-right">
          <h3 className="font-bold text-[#001F3F]">{selectedIntern.name}</h3>
          <p className="text-xs text-gray-400">
            {selectedIntern.position} | {selectedIntern.school}
          </p>
        </div>
      </div>

      <Card className="p-6 border-none shadow-md">
        <h3 className="text-lg font-bold text-[#001F3F] mb-6 border-b pb-4">Chi tiết quy trình thực tập</h3>
        <table className="w-full text-sm text-left">
          <thead className="text-gray-400 font-medium border-b italic">
            <tr>
              <th className="pb-4">Thông tin nhiệm vụ</th>
              <th className="pb-4 text-center">Tiến độ</th>
              <th className="pb-4">Minh chứng đã nộp</th>
              <th className="pb-4">Nhận xét của DN</th>
              <th className="pb-4 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {TASK_DETAILS.map((t, i) => (
              <tr key={i} className="group">
                <td className="py-4 font-bold text-gray-700">{t.task}</td>
                <td className="py-4">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-[10px] font-bold">{t.progress}%</span>
                    <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[#001F3F]" style={{ width: `${t.progress}%` }}></div>
                    </div>
                  </div>
                </td>
                <td className="py-4">
                  <a href="#" className="flex items-center gap-1 text-blue-600 underline">
                    {t.evidence} <ExternalLink className="w-3 h-3" />
                  </a>
                </td>
                <td className="py-4">
                  <div className="flex items-start gap-2 max-w-[200px]">
                    <MessageSquare className="w-4 h-4 text-gray-300 mt-1" />
                    <span className="text-xs text-gray-500">{t.note}</span>
                  </div>
                </td>
                <td className="py-4 text-right">
                  <Button
                    className="bg-[#001F3F] text-white text-xs px-3 h-8 rounded-full"
                    onClick={() => {
                      alert("Đã xác nhận hoàn thành nhiệm vụ này!");
                      setView("list");
                    }}
                  >
                    <CheckCircle className="w-3 h-3 mr-1" /> Xác nhận hoàn thành
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
