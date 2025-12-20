import { useState } from "react";
import { Search, Filter, RotateCcw, Users, Mail, Phone, GraduationCap } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";

// --- MOCK DATA: Dữ liệu giả lập sinh viên ---
const INITIAL_STUDENTS = [
  { id: "SV2021001", name: "Nguyễn Văn A", email: "a.nguyen@uni.edu.vn", phone: "0901234567", department: "CNTT", classId: "K15-CNTT1", major: "Kỹ thuật phần mềm", status: "doing" },
  { id: "SV2021002", name: "Trần Thị B", email: "b.tran@uni.edu.vn", phone: "0912345678", department: "Kinh Tế", classId: "K15-QTKD2", major: "Quản trị kinh doanh", status: "pending" },
  { id: "SV2021003", name: "Lê Hoàng C", email: "c.le@uni.edu.vn", phone: "0987654321", department: "CNTT", classId: "K15-HTTT", major: "Hệ thống thông tin", status: "completed" },
  { id: "SV2021004", name: "Phạm Minh D", email: "d.pham@uni.edu.vn", phone: "0968686868", department: "CNTT", classId: "K15-CNTT1", major: "Khoa học máy tính", status: "doing" },
  { id: "SV2021005", name: "Hoàng Văn E", email: "e.hoang@uni.edu.vn", phone: "0999888777", department: "Điện tử", classId: "K15-DTVT", major: "Điện tử viễn thông", status: "pending" },
];

export default function LecturerStudents() {
  // State lưu danh sách hiển thị
  const [students, setStudents] = useState(INITIAL_STUDENTS);

  // State lưu giá trị bộ lọc
  const [filters, setFilters] = useState({
    department: "",
    classId: "",
    status: "all", // all, pending, doing, completed
  });

  // Xử lý thay đổi ô nhập liệu
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  // HÀM LỌC: Ấn nút "Lọc" mới chạy
  const handleFilter = () => {
    let result = INITIAL_STUDENTS;

    // 1. Lọc theo Khoa (tìm kiếm gần đúng)
    if (filters.department) {
      result = result.filter((s) => s.department.toLowerCase().includes(filters.department.toLowerCase()));
    }

    // 2. Lọc theo Lớp (tìm kiếm gần đúng)
    if (filters.classId) {
      result = result.filter((s) => s.classId.toLowerCase().includes(filters.classId.toLowerCase()));
    }

    // 3. Lọc theo Trạng thái
    if (filters.status !== "all") {
      result = result.filter((s) => s.status === filters.status);
    }

    setStudents(result);
  };

  // HÀM LÀM MỚI: Reset về ban đầu
  const handleReset = () => {
    setFilters({ department: "", classId: "", status: "all" });
    setStudents(INITIAL_STUDENTS);
  };

  // Helper: Hiển thị trạng thái đẹp mắt
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-gray-100 text-gray-600 hover:bg-gray-200 border-gray-200">Chưa thực tập</Badge>;
      case "doing":
        return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-blue-200">Đang thực tập</Badge>;
      case "completed":
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-green-200">Đã thực tập</Badge>;
      default:
        return <Badge>Không xác định</Badge>;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Tiêu đề */}
      <div>
        <h1 className="text-2xl font-bold text-[#001F3F]">Danh Sách Sinh Viên</h1>
        <p className="text-gray-500">Quản lý và theo dõi sinh viên thuộc phạm vi phụ trách</p>
      </div>

      {/* PHẦN 1: BỘ LỌC TÌM KIẾM */}
      <Card className="p-6 border-none shadow-sm bg-white">
        <h2 className="font-bold text-[#001F3F] mb-4 flex items-center gap-2">
          <Filter className="w-5 h-5" /> Bộ lọc tìm kiếm
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          {/* Lọc Tên Khoa */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Tên Khoa</label>
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input name="department" placeholder="Nhập tên khoa..." className="pl-9" value={filters.department} onChange={handleInputChange} />
            </div>
          </div>

          {/* Lọc Mã Lớp */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Mã Lớp</label>
            <div className="relative">
              <Users className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input name="classId" placeholder="Nhập mã lớp..." className="pl-9" value={filters.classId} onChange={handleInputChange} />
            </div>
          </div>

          {/* Lọc Trạng Thái */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Trạng Thái</label>
            <select
              name="status"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001F3F] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              value={filters.status}
              onChange={handleInputChange}
            >
              <option value="all">-- Tất cả trạng thái --</option>
              <option value="pending">Chưa thực tập</option>
              <option value="doing">Đang thực tập</option>
              <option value="completed">Đã thực tập</option>
            </select>
          </div>

          {/* Nút thao tác */}
          <div className="flex gap-2">
            <Button onClick={handleFilter} className="flex-1 bg-[#001F3F] hover:bg-[#001F3F]/90 text-white font-bold">
              <Filter className="w-4 h-4 mr-2" /> Lọc
            </Button>
            <Button variant="outline" onClick={handleReset} className="bg-white border-gray-300 hover:bg-gray-50 text-gray-700" title="Làm mới bộ lọc">
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>

      {/* PHẦN 2: BẢNG DANH SÁCH SINH VIÊN */}
      <Card className="border-none shadow-sm overflow-hidden">
        <div className="p-6 border-b flex justify-between items-center bg-white">
          <h2 className="font-bold text-[#001F3F] text-lg">Kết quả tìm kiếm ({students.length})</h2>
          <Button variant="outline" size="sm" className="text-[#001F3F] border-[#001F3F]/20">
            Xuất Excel
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 font-bold">Mã sinh viên</th>
                <th className="px-6 py-4 font-bold">Họ và tên</th>
                <th className="px-6 py-4 font-bold">Thông tin liên lạc</th>
                <th className="px-6 py-4 font-bold">Ngành / Lớp</th>
                <th className="px-6 py-4 font-bold text-center">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {students.length > 0 ? (
                students.map((student) => (
                  <tr key={student.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="px-6 py-4 font-medium text-[#001F3F]">{student.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-blue-100 text-blue-700 text-xs font-bold">{student.name.split(" ").pop()?.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="font-semibold text-gray-800">{student.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Mail className="w-3 h-3" /> {student.email}
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Phone className="w-3 h-3" /> {student.phone}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <span className="font-medium text-gray-800">{student.major}</span>
                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded w-fit">{student.classId}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">{getStatusBadge(student.status)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-gray-500">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Search className="w-8 h-8 text-gray-300" />
                      <p>Không tìm thấy sinh viên nào phù hợp với bộ lọc.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination giả lập */}
        <div className="p-4 border-t flex justify-end gap-2 bg-gray-50">
          <span className="text-xs text-gray-500 self-center mr-4">Hiển thị 1-5 trên tổng số {students.length}</span>
          <Button variant="outline" size="sm" disabled>
            Trước
          </Button>
          <Button variant="outline" size="sm" className="bg-[#001F3F] text-white hover:bg-[#001F3F]/90">
            1
          </Button>
          <Button variant="outline" size="sm">
            2
          </Button>
          <Button variant="outline" size="sm">
            3
          </Button>
          <Button variant="outline" size="sm">
            Sau
          </Button>
        </div>
      </Card>
    </div>
  );
}
