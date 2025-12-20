import { useState } from "react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Building2, MapPin, Clock, Search, DollarSign, Briefcase, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const mockJobs = [
  {
    id: 1,
    title: "Thực Tập Sinh Frontend Developer",
    company: "FPT Software",
    location: "TP.HCM",
    type: "Full-time",
    salary: "5-8 triệu VNĐ",
    posted: "2 ngày trước",
    description: "Tham gia phát triển các dự án web với React, TypeScript. Được training on-job bởi các Senior Developer.",
    skills: ["ReactJS", "TypeScript", "Tailwind CSS"],
  },
  {
    id: 2,
    title: "Thực Tập Sinh Data Analyst",
    company: "VNPAY",
    location: "Hà Nội",
    type: "Part-time",
    salary: "4-6 triệu VNĐ",
    posted: "1 tuần trước",
    description: "Phân tích dữ liệu giao dịch, xây dựng báo cáo dashboard. Hỗ trợ team trong việc làm sạch dữ liệu.",
    skills: ["SQL", "Python", "PowerBI"],
  },
  {
    id: 3,
    title: "Thực Tập Sinh Marketing Digital",
    company: "Tiki Corporation",
    location: "TP.HCM",
    type: "Full-time",
    salary: "4-7 triệu VNĐ",
    posted: "3 ngày trước",
    description: "Lập kế hoạch chiến dịch marketing, quản lý social media, viết content chuẩn SEO cho website.",
    skills: ["Content", "SEO", "Social Media"],
  },
];

export default function StudentHome() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  // SỬA LỖI Ở ĐÂY: Thêm ": string" để khai báo kiểu dữ liệu
  const handleApply = (jobTitle: string) => {
    // Logic khi ấn ứng tuyển
    toast.success(`Đang chuyển đến hồ sơ ứng tuyển cho vị trí: ${jobTitle}`);
    navigate("/student/applications");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#001F3F]">Vị Trí Tuyển Dụng</h1>
          <p className="text-gray-600 mt-2">Các công việc phù hợp với chuyên ngành của bạn</p>
        </div>
      </div>

      {/* Search Bar */}
      <Card className="p-4 shadow-sm border-gray-200">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input placeholder="Tìm kiếm vị trí, công ty..." className="pl-10 h-11 border-gray-300 focus:border-[#001F3F]" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <Button className="h-11 px-8 bg-[#001F3F] hover:bg-[#001F3F]/90">Tìm Kiếm</Button>
        </div>
      </Card>

      {/* Job Listings Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockJobs.map((job) => (
          <div key={job.id} className="group relative h-[320px] w-full perspective-1000">
            {/* THẺ CHÍNH (Hiện khi chưa hover) */}
            <Card className="h-full p-6 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-xl border-gray-200 group-hover:border-[#001F3F]">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <Badge variant="outline" className="border-[#001F3F] text-[#001F3F] bg-[#001F3F]/5">
                    {job.type}
                  </Badge>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {job.posted}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-2 text-[#001F3F] line-clamp-2 min-h-[56px]">{job.title}</h3>

                <div className="space-y-3 text-gray-600">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-gray-400" />
                    <span className="font-medium">{job.company}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-gray-400" />
                    <span className="text-green-600 font-bold">{job.salary}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 mt-4">
                <p className="text-sm text-center text-gray-400 italic">Di chuyển chuột để xem chi tiết</p>
              </div>
            </Card>

            {/* LỚP PHỦ HOVER (Hiện đè lên khi hover) */}
            <div className="absolute inset-0 bg-[#001F3F] text-white p-6 rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 flex flex-col justify-between shadow-2xl z-10">
              <div>
                <h3 className="text-lg font-bold mb-4 border-b border-white/20 pb-2">Chi Tiết Công Việc</h3>
                <p className="text-sm text-gray-300 mb-4 leading-relaxed">{job.description}</p>

                <div className="mb-4">
                  <p className="text-xs font-bold text-gray-400 uppercase mb-2">Yêu cầu kỹ năng:</p>
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill, index) => (
                      <span key={index} className="text-xs bg-white/10 px-2 py-1 rounded text-white">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <Button onClick={() => handleApply(job.title)} className="w-full bg-white text-[#001F3F] hover:bg-gray-100 font-bold h-12 flex items-center justify-center gap-2 group/btn">
                <Briefcase className="w-4 h-4" />
                Ứng Tuyển Ngay
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
