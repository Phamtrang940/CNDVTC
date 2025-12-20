import { useState, useEffect } from "react";
import { Star, Search, ChevronLeft, Save, CheckCircle2 } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";

// --- DỮ LIỆU MẪU ---
const INTERNS = [
  { id: "TTS-001", name: "Nguyễn Văn A", school: "ĐH Bách Khoa" },
  { id: "TTS-002", name: "Trần Thị B", school: "ĐH Kinh tế Quốc dân" },
  { id: "TTS-003", name: "Lê Hoàng C", school: "ĐH FPT" },
  { id: "TTS-004", name: "Phạm Minh D", school: "ĐH Công nghệ" },
];

const CRITERIA = [
  { id: "c1", label: "Thái độ làm việc & Kỷ luật" },
  { id: "c2", label: "Kỹ năng chuyên môn" },
  { id: "c3", label: "Khả năng làm việc nhóm" },
  { id: "c4", label: "Tiến độ hoàn thành nhiệm vụ" },
  { id: "c5", label: "Khả năng học hỏi & Sáng tạo" },
];

const GRADE_VALUES: { [key: string]: number } = { A: 4, B: 3, C: 2, D: 1, F: 0 };

export default function BusinessEvaluation() {
  const [view, setView] = useState("list"); // list, evaluate
  const [selectedIntern, setSelectedIntern] = useState<any>(null);
  const [scores, setScores] = useState<{ [key: string]: string }>({});
  const [average, setAverage] = useState(0);

  // Tính điểm trung bình mỗi khi scores thay đổi
  useEffect(() => {
    const keys = Object.keys(scores);
    if (keys.length === 0) return;
    const total = keys.reduce((sum, key) => sum + GRADE_VALUES[scores[key]], 0);
    setAverage(parseFloat((total / CRITERIA.length).toFixed(2)));
  }, [scores]);

  const handleGradeChange = (criteriaId: string, grade: string) => {
    setScores((prev) => ({ ...prev, [criteriaId]: grade }));
  };

  const handleSubmitEvaluation = () => {
    alert("Lưu và gửi đánh giá thành công!");
    setView("list");
    setScores({});
  };

  // --- MÀN HÌNH 1: DANH SÁCH SINH VIÊN ---
  if (view === "list") {
    return (
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-[#001F3F]">Đánh giá thực tập</h2>
        </div>

        <Card className="p-4 border-none shadow-sm">
          <div className="relative w-full max-w-sm mb-6">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input type="text" placeholder="Tìm kiếm thực tập sinh..." className="pl-9 w-full p-2 border rounded-md text-sm outline-none focus:ring-1 focus:ring-[#001F3F]" />
          </div>

          <div className="overflow-x-auto rounded-lg border border-gray-100">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#001F3F]/5 text-[#001F3F] font-bold border-b">
                <tr>
                  <th className="px-6 py-4 text-center">Mã thực tập sinh</th>
                  <th className="px-6 py-4">Tên thực tập sinh</th>
                  <th className="px-6 py-4">Trường Đại học</th>
                  <th className="px-6 py-4 text-center">Đánh giá</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {INTERNS.map((intern) => (
                  <tr key={intern.id} className="hover:bg-blue-50/20 transition-colors">
                    <td className="px-6 py-4 text-center font-bold text-[#001F3F]">{intern.id}</td>
                    <td className="px-6 py-4 font-medium">{intern.name}</td>
                    <td className="px-6 py-4 text-gray-600">{intern.school}</td>
                    <td className="px-6 py-4 text-center">
                      <Button
                        variant="outline"
                        className="border-[#001F3F] text-[#001F3F] hover:bg-[#001F3F] hover:text-white"
                        onClick={() => {
                          setSelectedIntern(intern);
                          setView("evaluate");
                        }}
                      >
                        Thực hiện đánh giá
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

  // --- MÀN HÌNH 2: TRANG ĐÁNH GIÁ CHI TIẾT ---
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={() => setView("list")} className="text-gray-500">
          <ChevronLeft className="mr-2 w-4 h-4" /> Quay lại
        </Button>
        <div className="text-right">
          <h3 className="font-bold text-[#001F3F] text-xl">Trang Đánh giá thực tập</h3>
          <p className="text-sm text-gray-400 italic">
            Sinh viên: {selectedIntern.name} ({selectedIntern.id})
          </p>
        </div>
      </div>

      <Card className="p-8 shadow-xl border-t-4 border-t-[#001F3F]">
        <table className="w-full mb-8">
          <thead>
            <tr className="text-gray-400 text-xs uppercase tracking-widest border-b">
              <th className="text-left pb-4">Tiêu chí đánh giá</th>
              {["A", "B", "C", "D", "F"].map((grade) => (
                <th key={grade} className="text-center pb-4 w-16">
                  {grade}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {CRITERIA.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50/50">
                <td className="py-5 font-medium text-gray-700">{item.label}</td>
                {["A", "B", "C", "D", "F"].map((grade) => (
                  <td key={grade} className="text-center">
                    <input type="radio" name={item.id} className="w-5 h-5 accent-[#001F3F] cursor-pointer" onChange={() => handleGradeChange(item.id, grade)} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-600 uppercase tracking-tighter ml-1">Nhận xét chung</label>
            <textarea rows={4} className="w-full p-4 border rounded-2xl bg-gray-50 outline-none focus:ring-2 focus:ring-[#001F3F]/10 transition-all" placeholder="Điền nội dung nhận xét về quá trình thực tập..."></textarea>
          </div>

          <div className="bg-[#001F3F]/5 rounded-3xl p-8 flex flex-col items-center justify-center border border-[#001F3F]/10">
            <span className="text-xs font-bold text-[#001F3F] uppercase mb-2">Điểm trung bình</span>
            <div className="text-6xl font-black text-[#001F3F]">{average}</div>
            <p className="text-[10px] text-gray-400 mt-2 italic">Dựa trên thang điểm quy đổi A(4) - F(0)</p>
          </div>
        </div>

        <div className="mt-10 flex gap-4">
          <Button className="flex-1 bg-[#001F3F] text-white py-8 text-lg font-bold rounded-2xl shadow-lg hover:bg-blue-900" onClick={handleSubmitEvaluation}>
            <Save className="w-5 h-5 mr-2" /> Lưu và gửi đánh giá
          </Button>
          <Button variant="outline" className="px-10 py-8 text-lg font-bold rounded-2xl border-gray-200" onClick={() => setView("list")}>
            Đóng
          </Button>
        </div>
      </Card>
    </div>
  );
}
