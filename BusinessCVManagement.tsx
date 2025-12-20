import { useState } from "react";
import { Search, Filter, Download, Eye, XCircle, CheckCircle, ChevronLeft, FileText, GraduationCap, MapPin } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";

// --- DỮ LIỆU MẪU CV ---
// --- DỮ LIỆU MẪU CV (HƠN 20 ỨNG VIÊN) ---
const INITIAL_CVS = [
  // Chiến dịch: Frontend ReactJS
  { id: "UV-001", name: "Nguyễn Văn A", university: "ĐH Bách Khoa Hà Nội", campaign: "Thực tập sinh Frontend ReactJS", status: "pending", email: "vana@gmail.com" },
  { id: "UV-004", name: "Phạm Minh B", university: "ĐH Công nghệ - ĐHQGHN", campaign: "Thực tập sinh Frontend ReactJS", status: "pending", email: "minhd@gmail.com" },
  { id: "UV-007", name: "Hoàng Gia C", university: "Học viện Bưu chính Viễn thông", campaign: "Thực tập sinh Frontend ReactJS", status: "passed", email: "baohg@gmail.com" },
  { id: "UV-008", name: "Đặng Thu D", university: "ĐH Thủy lợi", campaign: "Thực tập sinh Frontend ReactJS", status: "failed", email: "thaodt@gmail.com" },
  { id: "UV-009", name: "Lý Hải Đ", university: "ĐH Giao thông Vận tải", campaign: "Thực tập sinh Frontend ReactJS", status: "pending", email: "danglh@gmail.com" },
  { id: "UV-010", name: "Ngô Chí E", university: "ĐH FPT", campaign: "Thực tập sinh Frontend ReactJS", status: "pending", email: "congnc@gmail.com" },
  { id: "UV-021", name: "Trịnh Kim F", university: "ĐH Mở Hà Nội", campaign: "Thực tập sinh Frontend ReactJS", status: "passed", email: "chitk@gmail.com" },

  // Chiến dịch: Marketing Content
  { id: "UV-002", name: "Trần Thị B", university: "ĐH Kinh tế Quốc dân", campaign: "Thực tập sinh Marketing Content", status: "passed", email: "thib@gmail.com" },
  { id: "UV-006", name: "Đỗ Thùy G", university: "ĐH Ngoại thương", campaign: "Thực tập sinh Marketing Content", status: "pending", email: "linhdt@gmail.com" },
  { id: "UV-011", name: "Nguyễn Mỹ H", university: "Học viện Báo chí & Tuyên truyền", campaign: "Thực tập sinh Marketing Content", status: "pending", email: "tamnm@gmail.com" },
  { id: "UV-012", name: "Bùi Anh H", university: "ĐH Thương mại", campaign: "Thực tập sinh Marketing Content", status: "failed", email: "tuanba@gmail.com" },
  { id: "UV-013", name: "Vũ Cát A", university: "ĐH Văn hóa", campaign: "Thực tập sinh Marketing Content", status: "pending", email: "tuongvc@gmail.com" },
  { id: "UV-014", name: "Nguyễn Văn D", university: "Nhạc viện TP.HCM", campaign: "Thực tập sinh Marketing Content", status: "passed", email: "tungmtp@gmail.com" },
  { id: "UV-022", name: "Hà Anh Tuấn", university: "ĐH Khoa học Xã hội & Nhân văn", campaign: "Thực tập sinh Marketing Content", status: "pending", email: "tuanha@gmail.com" },

  // Chiến dịch: Business Analyst
  { id: "UV-003", name: "Lê Hoàng E", university: "ĐH FPT", campaign: "Thực tập sinh Business Analyst", status: "failed", email: "hoangc@gmail.com" },
  { id: "UV-005", name: "Vũ Phương E", university: "ĐH Ngoại thương", campaign: "Thực tập sinh Business Analyst", status: "pending", email: "phuonge@gmail.com" },
  { id: "UV-015", name: "Phan Mạnh H", university: "ĐH Kinh tế TP.HCM", campaign: "Thực tập sinh Business Analyst", status: "pending", email: "quynhpm@gmail.com" },
  { id: "UV-016", name: "Trần Thị T", university: "ĐH Công nghiệp Hà Nội", campaign: "Thực tập sinh Business Analyst", status: "passed", email: "denvau@gmail.com" },
  { id: "UV-017", name: "Nguyễn Khoa N", university: "ĐH RMIT", campaign: "Thực tập sinh Business Analyst", status: "pending", email: "tiennkt@gmail.com" },
  { id: "UV-018", name: "Trần Thủy M", university: "Sân khấu Điện ảnh", campaign: "Thực tập sinh Business Analyst", status: "pending", email: "thanhtran@gmail.com" },
  { id: "UV-019", name: "Nguyễn Thảo A", university: "ĐH Hoa Sen", campaign: "Thực tập sinh Business Analyst", status: "passed", email: "tientt@gmail.com" },
  { id: "UV-020", name: "Nguyễn Thị N", university: "ĐH Kinh tế Tài chính", campaign: "Thực tập sinh Business Analyst", status: "failed", email: "hennie@gmail.com" },
];

export default function BusinessCVManagement() {
  const [view, setView] = useState("list"); // list, detail
  const [cvList, setCvList] = useState(INITIAL_CVS);
  const [selectedCV, setSelectedCV] = useState<any>(null);

  // --- HÀM CẬP NHẬT TRẠNG THÁI ---
  const updateStatus = (id: string, newStatus: "passed" | "failed") => {
    setCvList(cvList.map((cv) => (cv.id === id ? { ...cv, status: newStatus } : cv)));
    alert(newStatus === "passed" ? "Đã cập nhật: Trúng tuyển. Ứng viên đã được chuyển sang tab Theo dõi tiến độ." : "Đã cập nhật: Trượt.");
    setView("list");
  };

  // --- MÀN HÌNH DANH SÁCH CV ---
  if (view === "list") {
    return (
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-[#001F3F]">Quản lý hồ sơ CV</h2>
          </div>
          <Button className="bg-[#001F3F] text-white hover:bg-[#001F3F]/90">
            <Download className="w-4 h-4 mr-2" /> Xuất danh sách (Excel)
          </Button>
        </div>

        <Card className="p-4 border-none shadow-sm">
          {/* Bộ lọc */}
          <div className="flex flex-wrap gap-3 mb-6">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Tìm theo mã ứng viên (VD: UV-001)..." className="pl-9 w-full p-2 border rounded-md text-sm outline-none focus:ring-1 focus:ring-[#001F3F]" />
            </div>
            <select className="p-2 border rounded-md text-sm w-56 outline-none focus:ring-1 focus:ring-[#001F3F]">
              <option value="">Tất cả chiến dịch</option>
              <option>Thực tập sinh Frontend ReactJS</option>
              <option>Thực tập sinh Marketing Content</option>
              <option>Thực tập sinh Business Analyst</option>
            </select>
            <select className="p-2 border rounded-md text-sm w-44 outline-none focus:ring-1 focus:ring-[#001F3F]">
              <option value="">Tất cả trạng thái</option>
              <option value="pending">Đang chờ</option>
              <option value="passed">Trúng tuyển</option>
              <option value="failed">Trượt</option>
            </select>
          </div>

          {/* Bảng danh sách CV */}
          <div className="overflow-x-auto rounded-lg border border-gray-100">
            <table className="w-full text-sm text-left border-collapse">
              <thead className="bg-[#001F3F]/5 text-[#001F3F] font-bold border-b border-[#001F3F]/10">
                <tr>
                  <th className="px-6 py-4">Mã ứng viên</th>
                  <th className="px-6 py-4">Tên ứng viên</th>
                  <th className="px-6 py-4">Trường Đại học</th>
                  <th className="px-6 py-4">Chiến dịch</th>
                  <th className="px-6 py-4 text-center">Trạng thái</th>
                  <th className="px-6 py-4 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {cvList.map((cv) => (
                  <tr key={cv.id} className="hover:bg-blue-50/20 transition-colors">
                    <td className="px-6 py-4 font-semibold text-[#001F3F]">{cv.id}</td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{cv.name}</div>
                      <div className="text-xs text-gray-400">{cv.email}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      <div className="flex items-center gap-1.5">
                        <GraduationCap className="w-4 h-4 text-gray-400" /> {cv.university}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="outline" className="border-[#001F3F] text-[#001F3F] font-normal">
                        {cv.campaign}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {cv.status === "passed" && <Badge className="bg-[#001F3F] text-white border-none">Trúng tuyển</Badge>}
                      {cv.status === "failed" && <Badge className="bg-gray-100 text-gray-500 border-none">Trượt</Badge>}
                      {cv.status === "pending" && <Badge className="bg-blue-50 text-blue-600 border-none">Đang chờ</Badge>}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedCV(cv);
                            setView("detail");
                          }}
                          className="text-[#001F3F] hover:bg-blue-50"
                        >
                          <Eye className="w-4 h-4 mr-1" /> Chi tiết
                        </Button>
                        <Button variant="ghost" size="sm" className="text-gray-400 hover:text-[#001F3F]" title="Tải xuống CV">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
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

  // --- MÀN HÌNH CHI TIẾT CV ---
  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={() => setView("list")} className="text-gray-500 hover:text-[#001F3F]">
          <ChevronLeft className="mr-2 w-4 h-4" /> Quay lại danh sách
        </Button>
        <div className="flex gap-3">
          <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50" onClick={() => updateStatus(selectedCV.id, "failed")}>
            <XCircle className="w-4 h-4 mr-2" /> Đánh dấu Trượt
          </Button>
          <Button className="bg-[#001F3F] text-white hover:bg-[#001F3F]/90" onClick={() => updateStatus(selectedCV.id, "passed")}>
            <CheckCircle className="w-4 h-4 mr-2" /> Đánh dấu Trúng tuyển
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Cột trái: Thông tin ứng viên */}
        <Card className="p-6 space-y-6 shadow-sm border-none">
          <div className="text-center">
            <div className="w-24 h-24 bg-[#001F3F]/10 rounded-full flex items-center justify-center mx-auto mb-4 text-[#001F3F] text-3xl font-bold">{selectedCV.name.charAt(0)}</div>
            <h3 className="text-xl font-bold text-[#001F3F]">{selectedCV.name}</h3>
            <p className="text-sm text-gray-500">{selectedCV.id}</p>
          </div>

          <div className="space-y-4 border-t pt-4">
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Trường đại học</label>
              <div className="flex items-center gap-2 mt-1 text-sm text-gray-700">
                <GraduationCap className="w-4 h-4 text-[#001F3F]" /> {selectedCV.university}
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Chiến dịch ứng tuyển</label>
              <div className="mt-1 text-sm font-semibold text-[#001F3F]">{selectedCV.campaign}</div>
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Email</label>
              <div className="mt-1 text-sm text-gray-700 italic">{selectedCV.email}</div>
            </div>
          </div>

          <Button variant="outline" className="w-full border-[#001F3F] text-[#001F3F] hover:bg-blue-50 py-6">
            <Download className="w-4 h-4 mr-2" /> Download CV (PDF)
          </Button>
        </Card>

        {/* Cột phải: Xem trước CV */}
        <Card className="col-span-2 p-1 shadow-sm border-none bg-gray-200 min-h-[600px] flex flex-col">
          <div className="bg-white m-4 flex-1 rounded-lg shadow-inner flex flex-col items-center justify-center text-gray-400 space-y-4">
            <FileText className="w-16 h-16 opacity-20" />
            <div className="text-center">
              <p className="font-medium text-gray-600">Bản xem trước CV: {selectedCV.id}.pdf</p>
              <p className="text-xs">Hệ thống đang hiển thị tệp tin đính kèm từ ứng viên</p>
            </div>
            <div className="w-4/5 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="w-2/3 h-full bg-[#001F3F]/30"></div>
            </div>
            <p className="text-[10px] italic underline cursor-pointer hover:text-[#001F3F]">Mở trong tab mới để xem toàn màn hình</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
