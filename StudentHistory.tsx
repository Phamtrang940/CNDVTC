import { useState, useEffect } from "react";
import { Card } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { useNavigate } from "react-router-dom";
import { Eye, PenLine, Search, Filter, X, User, Briefcase, MapPin, Calendar, Mail, Phone, QrCode } from "lucide-react";
import { Input } from "../../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Label } from "../../components/ui/label";

// Mock dữ liệu: Đã đổi tất cả địa chỉ thành Hà Nội
const MOCK_HISTORY = [
  {
    id: 101,
    title: "Thực Tập Sinh Backend Java",
    company: "Viettel",
    date: "10/11/2025",
    status: "Accepted",
    fullName: "Nguyễn Văn A",
    email: "nguyenvana@university.edu.vn",
    phone: "0987654321",
    skills: "Java, Spring Boot",
    experience: "Đã làm dự án E-commerce",
    address: "Hà Nội",
  },
  { id: 102, title: "Thực Tập Sinh Tester", company: "FPT", date: "05/11/2025", status: "Rejected", fullName: "Nguyễn Văn A", skills: "Manual Testing", experience: "Chưa có", address: "Hà Nội" },
  { id: 103, title: "Thực Tập Sinh Marketing (Nháp)", company: "VinGroup", date: "20/12/2025", status: "Draft", fullName: "Nguyễn Văn A", skills: "Content, SEO", experience: "Viết content fanpage", address: "Hà Nội" },
  { id: 104, title: "Thực Tập Sinh HR (Nháp)", company: "TopCV", date: "19/12/2025", status: "Draft", fullName: "Nguyễn Văn A", skills: "Tuyển dụng", experience: "Tuyển dụng CLB", address: "Hà Nội" },
];

const getStatusConfig = (status: string) => {
  switch (status) {
    case "Accepted":
      return { color: "bg-green-50 text-green-700 border-green-200", text: "Đã chấp nhận" };
    case "Rejected":
      return { color: "bg-red-50 text-red-700 border-red-200", text: "Đã từ chối" };
    case "Pending":
      return { color: "bg-yellow-50 text-yellow-700 border-yellow-200", text: "Chờ xét duyệt" };
    case "Draft":
      return { color: "bg-gray-100 text-gray-600 border-gray-200", text: "Bản nháp" };
    default:
      return { color: "bg-gray-50", text: status };
  }
};

export default function StudentHistory() {
  const navigate = useNavigate();
  const [apps, setApps] = useState<any[]>([]);
  const [filterStatus, setFilterStatus] = useState("All");
  const [selectedApp, setSelectedApp] = useState<any>(null);

  useEffect(() => {
    const savedData = localStorage.getItem("studentApplications");
    let parsedData = [];
    if (savedData) parsedData = JSON.parse(savedData);
    const combinedData = [...parsedData, ...MOCK_HISTORY];
    const uniqueApps = Array.from(new Map(combinedData.map((item) => [item.id, item])).values());
    uniqueApps.sort((a, b) => new Date(b.updatedAt || b.date).getTime() - new Date(a.updatedAt || a.date).getTime());
    setApps(uniqueApps);
  }, []);

  const filteredApps = apps.filter((app) => {
    if (filterStatus === "All") return true;
    return app.status === filterStatus;
  });

  const handleEditDraft = (app: any) => {
    navigate("/student/applications", { state: { appToEdit: app } });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#001F3F]">Lịch Sử Ứng Tuyển</h1>
          <p className="text-gray-600 mt-2">Theo dõi và xem lại chi tiết các hồ sơ đã nộp</p>
        </div>
      </div>

      <Card className="p-4 shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input placeholder="Tìm kiếm..." className="pl-9" />
        </div>
        <div className="w-full md:w-48">
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger>
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4" />
                <SelectValue placeholder="Lọc trạng thái" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">Tất cả</SelectItem>
              <SelectItem value="Draft">Bản nháp</SelectItem>
              <SelectItem value="Pending">Chờ xét duyệt</SelectItem>
              <SelectItem value="Accepted">Đã chấp nhận</SelectItem>
              <SelectItem value="Rejected">Đã từ chối</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      <div className="space-y-4">
        {filteredApps.map((item, idx) => {
          const config = getStatusConfig(item.status);
          return (
            <Card key={idx} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:shadow-md transition-all shadow-sm group">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3">
                  <h3 className="font-bold text-lg text-gray-900 group-hover:text-[#001F3F] transition-colors">{item.title}</h3>
                  <Badge variant="outline" className={`${config.color} shadow-none`}>
                    {config.text}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4" /> {item.company}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" /> {item.updatedAt || item.date}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {item.status === "Draft" ? (
                  <Button onClick={() => handleEditDraft(item)} className="bg-[#001F3F] text-white hover:bg-[#001F3F]/90 gap-2 w-full md:w-auto">
                    <PenLine className="w-4 h-4" /> Tiếp Tục Soạn
                  </Button>
                ) : (
                  <Button variant="outline" onClick={() => setSelectedApp(item)} className="gap-2 w-full md:w-auto hover:border-[#001F3F] hover:text-[#001F3F]">
                    <Eye className="w-4 h-4" /> Xem Chi Tiết
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Modal Chi Tiết */}
      {selectedApp && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-xl w-full max-w-4xl p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-xl font-bold text-[#001F3F]">{selectedApp.title}</h2>
                <p className="text-gray-500 text-sm mt-1">{selectedApp.company}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setSelectedApp(null)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded border">
                  <Label className="text-gray-500 text-xs">Trạng Thái</Label>
                  <div className="mt-1">
                    <Badge className={getStatusConfig(selectedApp.status).color}>{getStatusConfig(selectedApp.status).text}</Badge>
                  </div>
                </div>
                <div>
                  <Label className="text-gray-500 text-xs">Họ Tên</Label>
                  <p className="font-medium">{selectedApp.fullName || "Nguyễn Văn A"}</p>
                </div>
                <div>
                  <Label className="text-gray-500 text-xs">Email</Label>
                  <p className="font-medium">{selectedApp.email || "nguyenvana@university.edu.vn"}</p>
                </div>
                <div>
                  <Label className="text-gray-500 text-xs">Địa Chỉ</Label>
                  <p className="font-medium">{selectedApp.address || "Hà Nội"}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <Label className="text-gray-500 text-xs">Kỹ Năng</Label>
                  <p className="p-2 bg-gray-50 rounded border text-sm">{selectedApp.skills || "..."}</p>
                </div>
                <div>
                  <Label className="text-gray-500 text-xs">Kinh Nghiệm</Label>
                  <p className="p-2 bg-gray-50 rounded border text-sm">{selectedApp.experience || "..."}</p>
                </div>
              </div>
            </div>
            <div className="mt-6 text-right">
              <Button onClick={() => setSelectedApp(null)}>Đóng</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
