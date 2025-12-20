import { useState } from "react";
import { Plus, Search, Filter, MapPin, CheckCircle, ChevronRight, ChevronLeft, Save, Trash2, Edit } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";

const INITIAL_CAMPAIGNS = [
  { id: 1, title: "Thực tập sinh Frontend ReactJS", area: "Hà Nội", date: "20/12/2025", status: "active", cvCount: 45 },
  { id: 2, title: "Thực tập sinh Marketing Content", area: "TP. Hồ Chí Minh", date: "15/12/2025", status: "active", cvCount: 28 },
  { id: 5, title: "Thực tập sinh Business Analyst", area: "TP. Hồ Chí Minh", date: "01/12/2025", status: "active", cvCount: 12 },
  { id: 3, title: "Thực tập sinh UI/UX Design", area: "Đà Nẵng", date: "10/12/2025", status: "closed", cvCount: 15 },
  { id: 4, title: "Thực tập sinh Backend NodeJS", area: "Hà Nội", date: "05/12/2025", status: "closed", cvCount: 60 },
  { id: 6, title: "Thực tập sinh Mobile Flutter", area: "Đà Nẵng", date: "25/11/2025", status: "closed", cvCount: 8 },
];

export default function BusinessRecruitment() {
  const [view, setView] = useState("list");
  const [campaigns, setCampaigns] = useState(INITIAL_CAMPAIGNS);
  const [editingCampaign, setEditingCampaign] = useState<any>(null);

  const handleDelete = (id: number) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa chiến dịch này không?")) {
      setCampaigns(campaigns.filter((c) => c.id !== id));
    }
  };

  const handleEdit = (camp: any) => {
    setEditingCampaign(camp);
    setView("update_detail");
  };

  if (view === "list") {
    return (
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-[#001F3F]">Chiến dịch tuyển dụng</h2>
            <p className="text-sm text-gray-500 italic">
              Đang có <span className="font-bold text-[#001F3F]">{campaigns.filter((c) => c.status === "active").length}</span> chiến dịch đang hoạt động.
            </p>
          </div>
          <Button
            onClick={() => {
              setEditingCampaign(null);
              setView("step1");
            }}
            className="bg-[#001F3F] text-white hover:bg-[#001F3F]/90"
          >
            <Plus className="w-4 h-4 mr-2" /> Tạo chiến dịch mới
          </Button>
        </div>

        <Card className="p-4 border-none shadow-sm">
          <div className="flex flex-wrap gap-3 mb-6">
            <div className="relative flex-1 min-w-[250px]">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Tìm kiếm tên chiến dịch..." className="pl-9 w-full p-2 border rounded-md text-sm outline-none" />
            </div>
            <Button variant="outline" className="text-sm border-[#001F3F] text-[#001F3F] hover:bg-[#001F3F]/5">
              <Filter className="w-4 h-4 mr-2" /> Lọc
            </Button>
          </div>

          <div className="overflow-x-auto rounded-lg border border-gray-100">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-600 font-bold border-b">
                <tr>
                  <th className="px-6 py-4">Chiến dịch</th>
                  <th className="px-6 py-4">Khu vực</th>
                  <th className="px-6 py-4 text-center">CV</th>
                  <th className="px-6 py-4 text-center">Trạng thái</th>
                  <th className="px-6 py-4 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {campaigns.map((camp) => (
                  <tr key={camp.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="px-6 py-4 font-bold text-[#001F3F]">{camp.title}</td>
                    <td className="px-6 py-4 text-gray-600">{camp.area}</td>
                    <td className="px-6 py-4 text-center">
                      <Badge variant="secondary" className="bg-blue-50 text-[#001F3F] border-none font-semibold">
                        {camp.cvCount} CV
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {camp.status === "active" ? <Badge className="bg-[#5bc364]/10 text-[#001F3F] border-none">Đang chạy</Badge> : <Badge className="bg-gray-100 text-gray-400 border-none italic">Đã đóng</Badge>}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Button onClick={() => handleEdit(camp)} variant="ghost" size="sm" className="h-8 w-8 p-0 text-[#001F3F] hover:bg-blue-50">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button onClick={() => handleDelete(camp.id)} variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-600 hover:bg-red-50">
                          <Trash2 className="w-4 h-4" />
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

  if (view === "update_detail") {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <Button variant="ghost" onClick={() => setView("list")} className="text-gray-500 hover:text-[#001F3F]">
          <ChevronLeft className="mr-2 w-4 h-4" /> Quay lại
        </Button>
        <Card className="p-8 shadow-md border-t-4 border-t-[#001F3F]">
          <div className="flex justify-between items-center border-b pb-4 mb-6">
            <h3 className="text-xl font-bold text-[#001F3F]">{editingCampaign ? `Chỉnh sửa: ${editingCampaign.title}` : "Cập nhật chi tiết tuyển dụng"}</h3>
            {editingCampaign && <Badge className="bg-[#001F3F] text-white">Chế độ chỉnh sửa</Badge>}
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="col-span-2">
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Tiêu đề hiển thị *</label>
              <input type="text" defaultValue={editingCampaign?.title} className="w-full p-2.5 border rounded focus:ring-1 focus:ring-[#001F3F] outline-none" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1 text-[#001F3F]">Mức lương dự kiến *</label>
              <input type="text" placeholder="Thỏa thuận hoặc 5-10 triệu" className="w-full p-2.5 border rounded" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Hạn nộp hồ sơ *</label>
              <input type="date" className="w-full p-2.5 border rounded" />
            </div>
            <div className="col-span-2 space-y-4 pt-4 border-t">
              <div>
                <label className="block text-sm font-bold text-[#001F3F] mb-1">Mô tả công việc</label>
                <textarea className="w-full p-3 border rounded-lg h-32 focus:ring-1 focus:ring-[#001F3F] outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-[#001F3F] mb-1">Quyền lợi ứng viên</label>
                <textarea className="w-full p-3 border rounded-lg h-32 focus:ring-1 focus:ring-[#001F3F] outline-none" />
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-8">
            <Button onClick={() => setView("list")} variant="outline" className="flex-1 py-6 border-[#001F3F] text-[#001F3F]">
              Hủy bỏ
            </Button>
            <Button
              onClick={() => {
                alert("Đã lưu thành công!");
                setView("list");
              }}
              className="flex-1 bg-[#001F3F] hover:bg-[#001F3F]/90 text-white font-bold py-6 shadow-lg uppercase tracking-wide"
            >
              <Save className="mr-2 w-5 h-5" /> Lưu và Đăng tin
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Button variant="ghost" onClick={() => setView("list")} className="text-gray-500">
        <ChevronLeft className="mr-2 w-4 h-4" /> Quay lại
      </Button>
      <Card className="p-8 shadow-md border-t-4 border-t-[#001F3F]">
        {view === "step1" && (
          <div className="space-y-6 text-center">
            <div className="w-12 h-12 bg-[#001F3F]/10 text-[#001F3F] rounded-full flex items-center justify-center font-bold mx-auto text-xl italic">1</div>
            <h3 className="text-2xl font-bold text-[#001F3F]">Thông tin cơ bản</h3>
            <input type="text" className="w-full p-4 border rounded-xl text-center text-lg focus:ring-1 focus:ring-[#001F3F] outline-none" placeholder="Nhập tên chiến dịch mới..." />
            <Button onClick={() => setView("step2")} className="w-full bg-[#001F3F] text-white py-6 text-lg rounded-xl">
              Tiếp tục bước 2 <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        )}
        {view === "step2" && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b pb-4">
              <span className="w-8 h-8 rounded-full bg-[#001F3F] text-white flex items-center justify-center font-bold">2</span>
              <h3 className="text-xl font-bold text-[#001F3F]">Thiết lập điều kiện</h3>
            </div>
            <textarea className="w-full p-4 border rounded-xl h-40 focus:ring-1 focus:ring-[#001F3F] outline-none" placeholder="Nhập các yêu cầu, từ khóa kỹ năng..." />
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setView("step1")} className="flex-1 py-6">
                Quay lại
              </Button>
              <Button onClick={() => setView("step3")} className="flex-1 bg-[#001F3F] text-white py-6">
                Hoàn tất thiết lập
              </Button>
            </div>
          </div>
        )}
        {view === "step3" && (
          <div className="text-center space-y-6 py-10">
            <div className="w-20 h-20 bg-[#001F3F]/5 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle className="w-12 h-12 text-[#001F3F] animate-pulse" />
            </div>
            <h2 className="text-3xl font-bold text-[#001F3F]">Sẵn sàng đăng tin!</h2>
            <p className="text-gray-500">Chiến dịch đã được khởi tạo thành công.</p>
            <Button onClick={() => setView("update_detail")} className="bg-[#001F3F] text-white px-12 py-6 text-xl rounded-2xl shadow-xl hover:scale-105 transition-transform">
              Cập nhật nội dung chi tiết
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
