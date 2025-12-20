import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, FileText, Download, Sparkles, CheckCircle2, Bot, Paperclip, Link as LinkIcon, ExternalLink } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Textarea } from "../../components/ui/textarea";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Badge } from "../../components/ui/badge";
import { toast } from "sonner";

export default function LecturerGrading() {
  const navigate = useNavigate();
  const { id } = useParams();

  // State form chấm điểm
  const [score, setScore] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);

  // MOCK DATA: Giả lập dữ liệu báo cáo chi tiết kèm minh chứng
  const reportDetail = {
    title: "Báo cáo Tuần 5 - Frontend Development",
    student: "Nguyễn Văn A",
    studentId: "SV2024001",
    submittedDate: "20/12/2025",
    content:
      "Trong tuần này, em đã hoàn thành các đầu việc:\n- Dựng layout Dashboard bằng ReactJS + TailwindCSS.\n- Tích hợp API đăng nhập/đăng ký.\n- Fix lỗi responsive trên mobile.\nEm gặp chút khó khăn ở phần xử lý State Management nhưng đã giải quyết được.",
    attachments: [
      { name: "Bao_cao_tuan_5.pdf", size: "1.2 MB", type: "file" },
      { name: "Source_Code_Demo.zip", size: "5.4 MB", type: "file" },
    ],
    links: [
      { title: "Github Repository", url: "https://github.com/nguyenvana/project" },
      { title: "Video Demo sản phẩm", url: "https://youtube.com/..." },
    ],
  };

  const handleAIGenerate = () => {
    setIsAiLoading(true);
    setFeedback("");
    setTimeout(() => {
      setIsAiLoading(false);
      setFeedback(
        `[AI Gợi ý]\n\n1. Ưu điểm:\n- Khối lượng công việc hoàn thành tốt.\n- Đã có sản phẩm demo cụ thể.\n\n2. Cải thiện:\n- Cần chú ý thêm về tối ưu hiệu năng render.\n- Code sạch, nhưng thiếu comment giải thích logic phức tạp.\n\n=> Đánh giá chung: Tốt.`
      );
      setScore("8.5");
      toast.success("AI đã phân tích xong báo cáo!");
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* HEADER */}
      <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm border border-gray-100 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="hover:bg-gray-100">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </Button>
          <div>
            <h1 className="text-lg font-bold text-[#001F3F]">{reportDetail.title}</h1>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span className="font-semibold text-gray-900">{reportDetail.student}</span>
              <span>•</span>
              <span>ID: {reportDetail.studentId}</span>
              <span>•</span>
              <span>Ngày nộp: {reportDetail.submittedDate}</span>
            </div>
          </div>
        </div>
        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 px-3 py-1">
          Chờ chấm
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-10">
        {/* CỘT TRÁI: NỘI DUNG & MINH CHỨNG (Chiếm 2/3) */}
        <div className="lg:col-span-2 space-y-6">
          {/* 1. Nội dung báo cáo */}
          <Card className="p-6 shadow-sm border-gray-100">
            <h3 className="font-bold text-[#001F3F] mb-4 flex items-center gap-2 border-b pb-2">
              <FileText className="w-5 h-5 text-blue-600" /> Nội dung báo cáo
            </h3>
            <div className="bg-slate-50 p-5 rounded-lg border border-slate-100 text-gray-800 leading-relaxed whitespace-pre-line text-sm">{reportDetail.content}</div>
          </Card>

          {/* 2. Tài liệu minh chứng (QUAN TRỌNG) */}
          <Card className="p-6 shadow-sm border-gray-100">
            <h3 className="font-bold text-[#001F3F] mb-4 flex items-center gap-2 border-b pb-2">
              <Paperclip className="w-5 h-5 text-blue-600" /> Tài liệu minh chứng
            </h3>

            <div className="space-y-3">
              {/* Danh sách File */}
              {reportDetail.attachments.map((file, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-slate-50 transition-colors bg-white">
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-100 p-2.5 rounded-lg">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-gray-900">{file.name}</p>
                      <p className="text-xs text-gray-500">{file.size}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="h-9 gap-2 text-gray-700 hover:text-blue-700 hover:border-blue-300">
                    <Download className="w-4 h-4" /> Tải về
                  </Button>
                </div>
              ))}

              {/* Danh sách Link */}
              {reportDetail.links.map((link, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 border border-indigo-100 bg-indigo-50/30 rounded-lg hover:bg-indigo-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="bg-white p-2.5 rounded-lg border border-indigo-100 shadow-sm">
                      <LinkIcon className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-gray-900">{link.title}</p>
                      <a href={link.url} target="_blank" rel="noreferrer" className="text-xs text-indigo-600 hover:underline">
                        {link.url}
                      </a>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="h-9 gap-2 text-indigo-700 border-indigo-200 bg-white hover:bg-indigo-50">
                    <ExternalLink className="w-4 h-4" /> Mở Link
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* CỘT PHẢI: CHẤM ĐIỂM (Chiếm 1/3) */}
        <div className="space-y-6">
          {/* AI Tool */}
          <Card className="p-0 overflow-hidden border-indigo-100 shadow-md">
            <div className="bg-gradient-to-r from-violet-600 to-indigo-600 p-4 text-white">
              <h3 className="font-bold flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-yellow-300" /> Trợ lý AI
              </h3>
              <p className="text-xs text-indigo-100 mt-1">Phân tích nội dung & minh chứng để gợi ý điểm.</p>
            </div>
            <div className="p-4 bg-white">
              <Button onClick={handleAIGenerate} disabled={isAiLoading} className="w-full bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 transition-all font-semibold">
                {isAiLoading ? <Bot className="w-4 h-4 mr-2 animate-bounce" /> : <Sparkles className="w-4 h-4 mr-2" />}
                {isAiLoading ? "Đang phân tích..." : "AI Chấm điểm tự động"}
              </Button>
            </div>
          </Card>

          {/* Form Chấm điểm */}
          <Card className="p-6 shadow-md border-gray-100 h-fit sticky top-24">
            <h3 className="font-bold text-[#001F3F] mb-5 border-b pb-2">Đánh giá & Cho điểm</h3>

            <div className="space-y-5">
              <div>
                <Label className="text-gray-700 font-semibold mb-1.5 block">Điểm số (Thang 10)</Label>
                <div className="flex items-center gap-2">
                  <Input type="number" value={score} onChange={(e) => setScore(e.target.value)} className="font-bold text-xl h-12 w-24 text-center border-gray-300 focus:border-[#001F3F] focus:ring-1 focus:ring-[#001F3F]" placeholder="0.0" />
                  <span className="text-gray-400 font-medium">/ 10 điểm</span>
                </div>
              </div>

              <div>
                <Label className="text-gray-700 font-semibold mb-1.5 block">Nhận xét chi tiết</Label>
                <Textarea value={feedback} onChange={(e) => setFeedback(e.target.value)} className="min-h-[150px] text-sm leading-relaxed border-gray-300 focus:border-[#001F3F]" placeholder="Nhập nhận xét của giảng viên..." />
              </div>

              <div className="pt-2">
                <Button className="w-full h-11 bg-[#001F3F] text-white hover:bg-[#001F3F]/90 font-bold shadow-lg shadow-blue-900/20" onClick={() => toast.success("Đã lưu kết quả đánh giá!")}>
                  <CheckCircle2 className="w-5 h-5 mr-2" /> Hoàn tất chấm điểm
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
