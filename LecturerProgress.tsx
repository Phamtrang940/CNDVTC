import { useState } from "react";
import { Search, Filter, RotateCcw, Building2, Users, Eye, X, AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";

// --- MOCK DATA: Đã thêm nhiều sinh viên hơn ---
const INITIAL_DATA = [
  {
    id: "SV2021001",
    name: "Nguyễn Văn A",
    classId: "K15-CNTT1",
    department: "CNTT",
    enterprise: "FPT Software",
    position: "Frontend Dev",
    gpa: 8.5,
    status: "doing",
    details: [
      { task: "Tìm hiểu ReactJS", created: "01/12/2025", submitted: "07/12/2025", score: 8.5, status: "approved", warnings: 0 },
      { task: "Xây dựng UI Login", created: "08/12/2025", submitted: "14/12/2025", score: 9.0, status: "approved", warnings: 0 },
      { task: "Tích hợp API", created: "15/12/2025", submitted: "-", score: null, status: "pending", warnings: 1 },
    ],
  },
  {
    id: "SV2021002",
    name: "Trần Thị B",
    classId: "K15-QTKD",
    department: "Kinh Tế",
    enterprise: "VinGroup",
    position: "HR Assistant",
    gpa: 9.0,
    status: "doing",
    details: [{ task: "Sàng lọc CV đợt 1", created: "01/12/2025", submitted: "05/12/2025", score: 9.0, status: "approved", warnings: 0 }],
  },
  {
    id: "SV2021003",
    name: "Lê Hoàng C",
    classId: "K14-DTVT",
    department: "Điện Tử",
    enterprise: "Viettel Networks",
    position: "Network Engineer",
    gpa: 7.8,
    status: "completed",
    details: [{ task: "Báo cáo tổng kết", created: "20/11/2025", submitted: "25/11/2025", score: 8.0, status: "approved", warnings: 0 }],
  },
  {
    id: "SV2021004",
    name: "Phạm Minh D",
    classId: "K15-CNTT2",
    department: "CNTT",
    enterprise: "VNG Corporation",
    position: "Game Tester",
    gpa: 8.2,
    status: "doing",
    details: [
      { task: "Test Case Login", created: "10/12/2025", submitted: "12/12/2025", score: 8.0, status: "approved", warnings: 0 },
      { task: "Test Case Payment", created: "15/12/2025", submitted: "-", score: null, status: "pending", warnings: 0 },
    ],
  },
  {
    id: "SV2021005",
    name: "Hoàng Văn E",
    classId: "K15-NNA",
    department: "Ngoại Ngữ",
    enterprise: "ILA Vietnam",
    position: "Teaching Assistant",
    gpa: 9.2,
    status: "doing",
    details: [{ task: "Trợ giảng lớp Kids", created: "01/12/2025", submitted: "07/12/2025", score: 9.5, status: "approved", warnings: 0 }],
  },
  {
    id: "SV2021006",
    name: "Đỗ Thị F",
    classId: "K15-KT",
    department: "Kế Toán",
    enterprise: "Deloitte Vietnam",
    position: "Audit Intern",
    gpa: 8.8,
    status: "doing",
    details: [{ task: "Kiểm kê quỹ", created: "05/12/2025", submitted: "10/12/2025", score: 8.5, status: "approved", warnings: 0 }],
  },
  {
    id: "SV2021007",
    name: "Vũ Văn G",
    classId: "K15-CNTT1",
    department: "CNTT",
    enterprise: "Momo",
    position: "Backend Dev",
    gpa: 7.5,
    status: "doing",
    details: [
      { task: "API Payment", created: "01/12/2025", submitted: "-", score: null, status: "pending", warnings: 2 }, // Cảnh báo nhiều
      { task: "Fix Bug Database", created: "05/12/2025", submitted: "06/12/2025", score: 7.0, status: "approved", warnings: 1 },
    ],
  },
  {
    id: "SV2021008",
    name: "Ngô Thị H",
    classId: "K15-MKT",
    department: "Marketing",
    enterprise: "Shopee",
    position: "Content Creator",
    gpa: 9.1,
    status: "completed",
    details: [
      { task: "Kịch bản TikTok", created: "20/11/2025", submitted: "22/11/2025", score: 9.0, status: "approved", warnings: 0 },
      { task: "Báo cáo cuối kỳ", created: "30/11/2025", submitted: "05/12/2025", score: 9.5, status: "approved", warnings: 0 },
    ],
  },
  {
    id: "SV2021009",
    name: "Bùi Văn I",
    classId: "K15-DTVT",
    department: "Điện Tử",
    enterprise: "Samsung R&D",
    position: "Embedded Dev",
    gpa: 8.0,
    status: "doing",
    details: [{ task: "Driver LCD", created: "10/12/2025", submitted: "15/12/2025", score: 8.0, status: "approved", warnings: 0 }],
  },
  {
    id: "SV2021010",
    name: "Lý Thị K",
    classId: "K15-DL",
    department: "Du Lịch",
    enterprise: "Saigontourist",
    position: "Tour Guide",
    gpa: 8.4,
    status: "doing",
    details: [{ task: "Dẫn đoàn Đà Nẵng", created: "12/12/2025", submitted: "-", score: null, status: "pending", warnings: 0 }],
  },
  {
    id: "SV2021011",
    name: "Trịnh Văn L",
    classId: "K15-CNTT3",
    department: "CNTT",
    enterprise: "NashTech",
    position: "Fullstack Dev",
    gpa: 8.6,
    status: "doing",
    details: [{ task: "CRUD Product", created: "01/12/2025", submitted: "03/12/2025", score: 8.5, status: "approved", warnings: 0 }],
  },
  {
    id: "SV2021012",
    name: "Phan Thị M",
    classId: "K15-TKDH",
    department: "Mỹ Thuật",
    enterprise: "Arena Multimedia",
    position: "Graphic Designer",
    gpa: 9.3,
    status: "completed",
    details: [{ task: "Thiết kế Poster", created: "25/11/2025", submitted: "28/11/2025", score: 9.5, status: "approved", warnings: 0 }],
  },
];

export default function LecturerProgress() {
  const [students, setStudents] = useState(INITIAL_DATA);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);

  // Bộ lọc
  const [filters, setFilters] = useState({
    department: "",
    classId: "",
    enterprise: "",
    status: "all",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleFilter = () => {
    let result = INITIAL_DATA;
    if (filters.department) result = result.filter((s) => s.department.toLowerCase().includes(filters.department.toLowerCase()));
    if (filters.classId) result = result.filter((s) => s.classId.toLowerCase().includes(filters.classId.toLowerCase()));
    if (filters.enterprise) result = result.filter((s) => s.enterprise.toLowerCase().includes(filters.enterprise.toLowerCase()));
    if (filters.status !== "all") result = result.filter((s) => s.status === filters.status);
    setStudents(result);
  };

  const handleReset = () => {
    setFilters({ department: "", classId: "", enterprise: "", status: "all" });
    setStudents(INITIAL_DATA);
  };

  const getStudentStatusBadge = (status: string) => {
    return status === "completed" ? <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-none">Đã thực tập</Badge> : <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-none">Đang thực tập</Badge>;
  };

  const getTaskStatusBadge = (status: string) => {
    return status === "approved" ? (
      <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50 flex items-center gap-1 w-fit">
        <CheckCircle2 className="w-3 h-3" /> Đã phê duyệt
      </Badge>
    ) : (
      <Badge variant="outline" className="text-orange-600 border-orange-200 bg-orange-50 flex items-center gap-1 w-fit">
        <Clock className="w-3 h-3" /> Đang chờ
      </Badge>
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-[#001F3F]">Theo Dõi Tiến Độ</h1>
        <p className="text-gray-500">Giám sát quá trình thực tập và kết quả nhiệm vụ của sinh viên</p>
      </div>

      {/* --- PHẦN 1: BỘ LỌC --- */}
      <Card className="p-6 border-none shadow-sm bg-white">
        <h2 className="font-bold text-[#001F3F] mb-4 flex items-center gap-2">
          <Filter className="w-5 h-5" /> Bộ lọc tìm kiếm
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Tên Khoa</label>
            <Input name="department" placeholder="Vd: CNTT" value={filters.department} onChange={handleInputChange} />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Mã Lớp</label>
            <Input name="classId" placeholder="Vd: K15-CNTT1" value={filters.classId} onChange={handleInputChange} />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Tên Doanh Nghiệp</label>
            <div className="relative">
              <Building2 className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <Input name="enterprise" placeholder="Vd: FPT" className="pl-9" value={filters.enterprise} onChange={handleInputChange} />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Trạng Thái</label>
            <select name="status" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={filters.status} onChange={handleInputChange}>
              <option value="all">-- Tất cả --</option>
              <option value="doing">Đang thực tập</option>
              <option value="completed">Đã thực tập</option>
            </select>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleFilter} className="flex-1 bg-[#001F3F] hover:bg-[#001F3F]/90 text-white font-bold">
              Lọc
            </Button>
            <Button variant="outline" onClick={handleReset} title="Làm mới">
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>

      {/* --- PHẦN 2: DANH SÁCH SINH VIÊN --- */}
      <Card className="border-none shadow-sm overflow-hidden">
        <div className="p-4 bg-gray-50 border-b flex justify-between items-center">
          <h3 className="font-bold text-gray-700">Danh sách hiển thị: {students.length} sinh viên</h3>
        </div>
        <div className="overflow-x-auto max-h-[600px]">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100 border-b sticky top-0 z-10">
              <tr>
                <th className="px-6 py-4 font-bold">Mã SV</th>
                <th className="px-6 py-4 font-bold">Họ và tên</th>
                <th className="px-6 py-4 font-bold">Doanh nghiệp</th>
                <th className="px-6 py-4 font-bold">Vị trí</th>
                <th className="px-6 py-4 font-bold text-center">Điểm TB</th>
                <th className="px-6 py-4 font-bold text-center">Trạng thái</th>
                <th className="px-6 py-4 font-bold text-center">Chi tiết</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-blue-50/30 transition-colors">
                  <td className="px-6 py-4 font-bold text-[#001F3F]">{student.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-blue-100 text-blue-700 text-xs font-bold">{student.name.split(" ").pop()?.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <span className="font-semibold text-gray-800 block">{student.name}</span>
                        <span className="text-xs text-gray-500">{student.classId}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-700">{student.enterprise}</td>
                  <td className="px-6 py-4 text-gray-600">{student.position}</td>
                  <td className="px-6 py-4 text-center font-bold text-[#001F3F] text-base">{student.gpa}</td>
                  <td className="px-6 py-4 text-center">{getStudentStatusBadge(student.status)}</td>
                  <td className="px-6 py-4 text-center">
                    <Button variant="outline" size="sm" onClick={() => setSelectedStudent(student)} className="text-blue-600 border-blue-200 hover:bg-blue-50">
                      <Eye className="w-4 h-4 mr-1" /> Chi tiết
                    </Button>
                  </td>
                </tr>
              ))}
              {students.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-gray-500">
                    Không tìm thấy sinh viên nào
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* --- MODAL CHI TIẾT --- */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in">
          <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full p-6 relative animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            <button onClick={() => setSelectedStudent(null)} className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded-full text-gray-500">
              <X className="w-6 h-6" />
            </button>

            <div className="mb-6 border-b pb-4">
              <h2 className="text-xl font-bold text-[#001F3F] mb-1">Chi Tiết Tiến Độ</h2>
              <p className="text-gray-500">
                Sinh viên: <span className="font-bold text-black">{selectedStudent.name}</span> - {selectedStudent.id}
              </p>
            </div>

            {/* BẢNG CHI TIẾT NHIỆM VỤ */}
            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-100 text-gray-700 font-bold uppercase text-xs">
                  <tr>
                    <th className="px-4 py-3">Tên nhiệm vụ</th>
                    <th className="px-4 py-3 text-center">Ngày tạo</th>
                    <th className="px-4 py-3 text-center">Ngày nộp</th>
                    <th className="px-4 py-3 text-center">Điểm</th>
                    <th className="px-4 py-3 text-center">Trạng thái</th>
                    <th className="px-4 py-3 text-center">Cảnh báo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {selectedStudent.details.map((task: any, idx: number) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-900">{task.task}</td>
                      <td className="px-4 py-3 text-center text-gray-600">{task.created}</td>
                      <td className="px-4 py-3 text-center text-gray-600">{task.submitted}</td>
                      <td className="px-4 py-3 text-center font-bold text-[#001F3F]">{task.score !== null ? task.score : <span className="text-gray-400 font-normal">-</span>}</td>
                      <td className="px-4 py-3 text-center flex justify-center">{getTaskStatusBadge(task.status)}</td>
                      <td className="px-4 py-3 text-center">
                        {task.warnings > 0 ? (
                          <span className="inline-flex items-center text-red-600 font-bold bg-red-50 px-2 py-0.5 rounded-full text-xs">
                            <AlertTriangle className="w-3 h-3 mr-1" /> {task.warnings}
                          </span>
                        ) : (
                          <span className="text-gray-400">0</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex justify-end">
              <Button onClick={() => setSelectedStudent(null)} className="bg-[#001F3F] text-white">
                Đóng
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
