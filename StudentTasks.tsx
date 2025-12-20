import { useState } from "react";
import { Card } from "../../components/ui/card";
import { Checkbox } from "../../components/ui/checkbox";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Upload, FileText, Link as LinkIcon, AlertCircle, CheckCircle2, X, Clock } from "lucide-react";
import { toast } from "sonner";

// Mock dữ liệu nhiệm vụ
const INITIAL_TASKS = [
  { id: 1, title: "Nộp báo cáo tuần 1", dueDate: "2025-01-15", status: "pending", week: 1, proof: null },
  { id: 2, title: "Hoàn thành module đăng nhập", dueDate: "2025-01-20", status: "completed", week: 1, proof: "github-link..." },
  { id: 3, title: "Tham gia họp nhóm", dueDate: "2025-01-22", status: "overdue", week: 2, proof: null },
  { id: 4, title: "Viết tài liệu thiết kế CSDL", dueDate: "2025-02-01", status: "pending", week: 2, proof: null },
];

export default function StudentTasks() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  // State cho Modal Nộp Minh Chứng
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [uploadType, setUploadType] = useState<"file" | "link">("file");
  const [proofValue, setProofValue] = useState("");

  const weeks = [...new Set(tasks.map((t) => t.week))].sort((a, b) => a - b);

  const handleToggleTask = (taskId: number) => {
    setTasks(
      tasks.map((t) => {
        if (t.id === taskId) {
          const newStatus = t.status === "completed" ? "pending" : "completed";
          return { ...t, status: newStatus };
        }
        return t;
      })
    );
  };

  const openUploadModal = (task: any) => {
    setSelectedTask(task);
    setProofValue(task.proof || ""); // Load lại minh chứng cũ nếu có
    setUploadType("file");
  };

  const handleSubmitProof = () => {
    if (!proofValue) {
      toast.error("Vui lòng chọn file hoặc nhập link minh chứng");
      return;
    }

    setTasks(tasks.map((t) => (t.id === selectedTask.id ? { ...t, status: "completed", proof: proofValue } : t)));

    toast.success("Nộp minh chứng thành công!");
    setSelectedTask(null);
  };

  const getStatusBadge = (status: string, dueDate: string) => {
    switch (status) {
      case "completed":
        return (
          <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-green-200 gap-1">
            <CheckCircle2 className="w-3 h-3" /> Đã hoàn thành
          </Badge>
        );
      case "overdue":
        return (
          <Badge variant="destructive" className="gap-1">
            <AlertCircle className="w-3 h-3" /> Nộp muộn
          </Badge>
        );
      default:
        const isLate = new Date(dueDate) < new Date("2025-01-25");
        if (isLate)
          return (
            <Badge variant="destructive" className="gap-1">
              <AlertCircle className="w-3 h-3" /> Quá hạn
            </Badge>
          );
        return (
          <Badge variant="secondary" className="gap-1">
            <Clock className="w-3 h-3" /> Chờ xử lý
          </Badge>
        );
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-[#001F3F]">Nhiệm Vụ Thực Tập</h1>
        <p className="text-gray-600 mt-2">Theo dõi tiến độ và nộp minh chứng cho giảng viên</p>
      </div>

      <div className="space-y-8">
        {weeks.map((week) => (
          <div key={week} className="space-y-4">
            <h2 className="text-xl font-bold text-[#001F3F] border-b pb-2">Tuần {week}</h2>

            {tasks
              .filter((t) => t.week === week)
              .map((task) => (
                <Card key={task.id} className={`p-6 transition-all hover:shadow-md ${task.status === "completed" ? "bg-gray-50/50" : "bg-white"}`}>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <Checkbox checked={task.status === "completed"} onCheckedChange={() => handleToggleTask(task.id)} className="mt-1 data-[state=checked]:bg-[#001F3F] data-[state=checked]:border-[#001F3F]" />
                      <div>
                        <h3 className={`font-bold text-lg ${task.status === "completed" ? "text-gray-500 line-through" : "text-gray-900"}`}>{task.title}</h3>
                        <div className="flex items-center gap-3 text-sm mt-1 text-gray-500">
                          <span>Hạn: {task.dueDate}</span>
                          {task.status === "overdue" && <span className="text-red-500 text-xs font-semibold flex items-center gap-1">(Đã quá hạn nộp bài)</span>}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 ml-8 md:ml-0">
                      {getStatusBadge(task.status, task.dueDate)}
                      <Button size="sm" variant="outline" onClick={() => openUploadModal(task)} className="border-[#001F3F] text-[#001F3F] hover:bg-[#001F3F]/5 gap-2">
                        <Upload className="w-4 h-4" />
                        {task.proof ? "Nộp Lại" : "Nộp Minh Chứng"}
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
          </div>
        ))}
      </div>

      {/* --- MODAL NỘP MINH CHỨNG (ĐÃ FIX) --- */}
      {selectedTask && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in">
          {/* Ngăn chặn sự kiện click từ bên trong nổi ra ngoài overlay */}
          <div className="bg-white rounded-xl w-full max-w-md shadow-xl p-6 relative" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-[#001F3F]">Nộp Minh Chứng</h3>
              <Button variant="ghost" size="icon" onClick={() => setSelectedTask(null)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-2">Nhiệm vụ:</p>
              <p className="font-bold text-gray-900">{selectedTask.title}</p>
            </div>

            {/* Tabs chọn loại nộp */}
            <div className="flex gap-2 mb-6 p-1 bg-gray-100 rounded-lg">
              <button
                onClick={() => setUploadType("file")}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all flex items-center justify-center gap-2 ${uploadType === "file" ? "bg-white shadow text-[#001F3F]" : "text-gray-500 hover:text-gray-900"}`}
              >
                <FileText className="w-4 h-4" /> Tải File
              </button>
              <button
                onClick={() => setUploadType("link")}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all flex items-center justify-center gap-2 ${uploadType === "link" ? "bg-white shadow text-[#001F3F]" : "text-gray-500 hover:text-gray-900"}`}
              >
                <LinkIcon className="w-4 h-4" /> Gắn Link
              </button>
            </div>

            {/* Nội dung form */}
            <div className="space-y-4 mb-8">
              {uploadType === "file" ? (
                // SỬA: Thay div bao ngoài bằng label luôn để vùng click chính xác
                // Bỏ position absolute để tránh đè lên nút Hủy
                <label htmlFor="file-upload" className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:bg-gray-50 cursor-pointer transition-colors w-full">
                  <Upload className="w-10 h-10 text-gray-400 mb-2" />
                  <p className="text-sm text-gray-600 font-medium">Click để tải file lên</p>
                  <p className="text-xs text-gray-400 mt-1">PDF, Word, JPG (Max 5MB)</p>

                  {/* Input nằm trong Label nên click vào vùng nào trong label cũng ăn */}
                  <input type="file" className="hidden" id="file-upload" onChange={(e) => setProofValue(e.target.files?.[0]?.name || "")} />

                  {proofValue && <p className="mt-2 text-sm text-[#001F3F] font-bold">Đã chọn: {proofValue}</p>}
                </label>
              ) : (
                <div className="space-y-2">
                  <Label>Đường dẫn minh chứng</Label>
                  <Input placeholder="https://drive.google.com/..." value={proofValue} onChange={(e) => setProofValue(e.target.value)} />
                </div>
              )}
            </div>

            {/* Footer buttons - Nằm hoàn toàn bên ngoài thẻ label ở trên */}
            <div className="flex justify-end gap-3">
              <Button
                type="button" // Thêm type button để chắc chắn
                variant="outline"
                onClick={() => setSelectedTask(null)}
              >
                Hủy bỏ
              </Button>
              <Button type="button" onClick={handleSubmitProof} className="bg-[#001F3F] text-white hover:bg-[#001F3F]/90">
                Xác nhận nộp
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
