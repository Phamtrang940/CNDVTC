import { useState } from "react";
import { ClipboardList, Plus, Search, Calendar, Users, FileCheck, Save, Clock, Trash2, Edit3, X, AlertCircle, ArrowRight } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";

const INITIAL_TASKS = [
  { id: 1, name: "Onboarding & Thiết lập môi trường", description: "Cài đặt các công cụ cần thiết và đọc tài liệu quy định công ty.", duration: "Tuần 1", group: "Kỹ thuật", intern: "Nguyễn Văn A", evidence: "Ảnh chụp màn hình", priority: "High" },
  { id: 2, name: "Nghiên cứu thị trường & Đối thủ", description: "Phân tích 3 đối thủ cạnh tranh trực tiếp và lập bảng so sánh.", duration: "Tuần 1", group: "Marketing", intern: "Trần Thị B", evidence: "File PDF báo cáo", priority: "Medium" },
  { id: 3, name: "Thiết kế Wireframe Mobile App", description: "Sử dụng Figma để thiết kế luồng đăng ký dự án Smart Internship.", duration: "Tuần 2", group: "Design", intern: "Lê Hoàng C", evidence: "Link Figma", priority: "High" },
];

export default function BusinessProcess() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [searchTerm, setSearchTerm] = useState("");

  // State quản lý Popup
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentTask, setCurrentTask] = useState<any>(null); // null = tạo mới, có data = sửa/xem

  // --- LOGIC XỬ LÝ ---
  const handleOpenModal = (task: any = null) => {
    setCurrentTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentTask(null);
  };

  const handleDelete = (id: number) => {
    if (confirm("Bạn có chắc chắn muốn xóa quy trình này?")) {
      setTasks(tasks.filter((t) => t.id !== id));
      handleCloseModal();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);

    // Tạo đối tượng dữ liệu mới từ Form
    const taskData = {
      id: currentTask ? currentTask.id : Date.now(), // Nếu sửa thì giữ ID cũ, nếu tạo mới thì dùng timestamp
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      duration: formData.get("duration") as string,
      group: formData.get("group") as string,
      intern: formData.get("intern") as string,
      evidence: currentTask?.evidence || "Chưa có minh chứng",
      priority: currentTask?.priority || "Medium",
    };

    // SỬA LỖI TẠI ĐÂY: Thêm kiểm tra điều kiện an toàn
    if (currentTask && currentTask.id) {
      // Trường hợp CHỈNH SỬA
      setTasks((prevTasks) => prevTasks.map((t) => (t.id === currentTask.id ? taskData : t)));
    } else {
      // Trường hợp TẠO MỚI
      setTasks((prevTasks) => [taskData, ...prevTasks]);
    }

    handleCloseModal(); // Đóng Popup sau khi xong
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10 relative">
      {/* Header */}
      <div className="flex justify-between items-end border-b border-gray-200 pb-6 text-navy-900">
        <div>
          <h2 className="text-2xl font-bold text-[#001F3F]">Chiến dịch tuyển dụng</h2>
          <p className="text-gray-500 mt-1 flex items-center gap-2">
            <ClipboardList className="w-4 h-4" /> Quản lý lộ trình đào tạo và nhiệm vụ sinh viên
          </p>
        </div>
        <Button onClick={() => handleOpenModal()} className="bg-[#001F3F] text-white hover:bg-blue-900 shadow-lg px-6 py-6 rounded-2xl transition-all font-bold">
          <Plus className="w-5 h-5 mr-2" /> Thiết lập quy trình mới
        </Button>
      </div>

      {/* Tìm kiếm */}
      <div className="relative w-full md:w-96">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Tìm tên nhiệm vụ..."
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#001F3F]/10 outline-none transition-all shadow-sm"
        />
      </div>

      {/* Grid Danh sách */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {tasks
          .filter((t) => t.name.toLowerCase().includes(searchTerm.toLowerCase()))
          .map((task) => (
            <Card key={task.id} className="group bg-white border border-gray-100 hover:border-[#001F3F]/40 hover:shadow-2xl transition-all duration-300 rounded-3xl p-6 relative">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-[#001F3F]/5 rounded-2xl text-[#001F3F] group-hover:bg-[#001F3F] group-hover:text-white transition-colors">
                  <ClipboardList className="w-6 h-6" />
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="sm" onClick={() => handleOpenModal(task)} className="h-9 w-9 p-0 rounded-full hover:bg-blue-50 text-[#001F3F]">
                    <Edit3 className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(task.id)} className="h-9 w-9 p-0 rounded-full hover:bg-red-50 text-red-500">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Badge variant="secondary" className="text-[10px] font-bold uppercase tracking-widest bg-gray-100 text-gray-500">
                  {task.group}
                </Badge>
                <h3 className="font-bold text-[#001F3F] text-lg leading-tight">{task.name}</h3>
              </div>

              <div className="mt-6 pt-6 border-t border-dashed border-gray-200 grid grid-cols-2 gap-4">
                <div className="text-xs font-semibold text-gray-600 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#001F3F]" /> {task.duration}
                </div>
                <div className="text-xs font-semibold text-gray-600 flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-[#001F3F]" /> {task.intern}
                </div>
              </div>

              <button
                onClick={() => handleOpenModal(task)}
                className="mt-5 w-full py-2.5 rounded-xl border border-gray-100 text-[11px] font-black text-[#001F3F] uppercase tracking-widest hover:bg-[#001F3F] hover:text-white transition-all flex items-center justify-center gap-2"
              >
                Xem chi tiết & Sửa <ArrowRight className="w-3 h-3" />
              </button>
            </Card>
          ))}
      </div>

      {/* --- POPUP (MODAL) TỔNG --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          {/* Backdrop mờ */}
          <div className="absolute inset-0 bg-[#001F3F]/40 backdrop-blur-sm" onClick={handleCloseModal}></div>

          {/* Nội dung Modal */}
          <Card className="relative w-full max-w-xl bg-white shadow-2xl rounded-[32px] overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="absolute top-0 left-0 w-full h-2 bg-[#001F3F]"></div>

            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-black text-[#001F3F]">{currentTask ? "Chi tiết & Chỉnh sửa" : "Tạo quy trình mới"}</h3>
                <button onClick={handleCloseModal} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <X className="w-6 h-6 text-gray-400" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Tên nhiệm vụ</label>
                  <input
                    name="name"
                    required
                    defaultValue={currentTask?.name}
                    className="w-full mt-1.5 px-5 py-4 bg-gray-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-[#001F3F]/10 font-bold text-[#001F3F]"
                    placeholder="Nhập tên nhiệm vụ..."
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Mô tả chi tiết</label>
                  <textarea
                    name="description"
                    rows={3}
                    defaultValue={currentTask?.description}
                    className="w-full mt-1.5 px-5 py-4 bg-gray-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-[#001F3F]/10 font-medium"
                    placeholder="Mô tả các bước thực hiện..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Thời gian</label>
                    <select name="duration" defaultValue={currentTask?.duration} className="w-full mt-1.5 px-5 py-4 bg-gray-50 border-none rounded-2xl outline-none font-bold text-gray-700 appearance-none">
                      <option>Tuần 1</option>
                      <option>Tuần 2</option>
                      <option>Tuần 3</option>
                      <option>Tuần 4</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Nhóm ngành</label>
                    <select name="group" defaultValue={currentTask?.group} className="w-full mt-1.5 px-5 py-4 bg-gray-50 border-none rounded-2xl outline-none font-bold text-gray-700 appearance-none">
                      <option>Kỹ thuật</option>
                      <option>Marketing</option>
                      <option>Design</option>
                      <option>Business Analyst</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Thực tập sinh phụ trách</label>
                  <input name="intern" defaultValue={currentTask?.intern} className="w-full mt-1.5 px-5 py-4 bg-gray-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-[#001F3F]/10 font-bold" placeholder="Tên sinh viên..." />
                </div>

                <div className="flex gap-3 pt-4">
                  {currentTask && (
                    <Button type="button" onClick={() => handleDelete(currentTask.id)} className="flex-1 bg-red-50 text-red-600 hover:bg-red-100 py-7 rounded-2xl font-bold border-none shadow-none">
                      Xóa quy trình
                    </Button>
                  )}
                  <Button type="submit" className="flex-[2] bg-[#001F3F] text-white hover:bg-blue-900 py-7 rounded-2xl font-black text-lg shadow-xl shadow-blue-900/20">
                    {currentTask ? "CẬP NHẬT THAY ĐỔI" : "LƯU QUY TRÌNH MỚI"}
                  </Button>
                </div>
              </form>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
