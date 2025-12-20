import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Users, FileText, AlertTriangle, Bell, ChevronRight, X } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Badge } from "../../components/ui/badge";

export default function LecturerHome() {
  const navigate = useNavigate();
  const [selectedNotification, setSelectedNotification] = useState<any>(null);

  // 1. DỮ LIỆU THỐNG KÊ
  const stats = [
    {
      label: "Sinh viên phụ trách",
      value: 45,
      icon: Users,
      bg: "bg-blue-100",
      color: "text-blue-700",
    },
    {
      label: "Số lượng báo cáo",
      value: 128,
      icon: FileText,
      bg: "bg-green-100",
      color: "text-green-700",
    },
    {
      label: "Số lượng SV bị cảnh báo",
      value: 3,
      icon: AlertTriangle,
      bg: "bg-red-100",
      color: "text-red-700",
    },
  ];

  // 2. DỮ LIỆU BÁO CÁO MỚI
  const recentReports = [
    { id: 101, studentName: "Nguyễn Văn A", reportTitle: "Báo cáo Tuần 5 - Backend", time: "10:00 AM", status: "new" },
    { id: 102, studentName: "Trần Thị B", reportTitle: "Khảo sát yêu cầu khách hàng", time: "09:30 AM", status: "new" },
    { id: 103, studentName: "Lê Hoàng C", reportTitle: "Thiết kế giao diện Figma", time: "Hôm qua", status: "viewed" },
    { id: 104, studentName: "Phạm Minh D", reportTitle: "Viết Unit Test module Login", time: "Hôm qua", status: "viewed" },
  ];

  // 3. DỮ LIỆU THÔNG BÁO QUAN TRỌNG
  const notifications = [
    {
      id: 1,
      title: "Nhắc nhở nộp điểm giữa kỳ",
      date: "20/12/2025",
      content: "Kính gửi quý thầy cô, hạn chót nộp điểm đánh giá giữa kỳ cho sinh viên thực tập là ngày 25/12. Vui lòng hoàn tất trên hệ thống trước thời hạn.",
    },
    {
      id: 2,
      title: "Lịch bảo vệ đồ án đợt 1",
      date: "18/12/2025",
      content: "Lịch bảo vệ đồ án tốt nghiệp đợt 1 dự kiến sẽ diễn ra vào tuần đầu tháng 1. Thầy cô vui lòng đôn đốc sinh viên hoàn thiện báo cáo.",
    },
    {
      id: 3,
      title: "Quy định mới về chấm báo cáo",
      date: "15/12/2025",
      content: "Nhà trường cập nhật quy định mới: Mỗi báo cáo tuần cần có ít nhất 1 hình ảnh minh chứng tiến độ.",
    },
  ];

  const handleClickStudentName = (reportId: number) => {
    navigate(`/lecturer/grading/${reportId}`);
  };

  const handleViewNotificationDetail = (notif: any) => {
    setSelectedNotification(notif);
  };

  const handleViewAllNotifications = () => {
    alert("Chuyển đến trang danh sách tất cả thông báo");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-[#001F3F]">Trang Chủ</h1>
        <p className="text-gray-500">Thông tin tổng quan</p>
      </div>

      {/* --- SỬA LỖI LAYOUT Ở ĐÂY --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((item, index) => (
          <Card key={index} className="p-6 border-none shadow-sm">
            {/* Thêm thẻ div bọc ngoài với flex-row để chắc chắn nằm ngang */}
            <div className="flex flex-row items-center justify-between w-full">
              <div className="flex flex-col items-start">
                {" "}
                {/* Căn text sang trái */}
                <p className="text-sm font-medium text-gray-500 mb-1">{item.label}</p>
                <h3 className="text-3xl font-bold text-[#001F3F]">{item.value}</h3>
              </div>
              <div className={`p-4 rounded-full ${item.bg}`}>
                <item.icon className={`w-6 h-6 ${item.color}`} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bảng báo cáo */}
        <div className="lg:col-span-2">
          <Card className="h-full border-none shadow-sm flex flex-col">
            <div className="p-6 border-b">
              <h2 className="text-lg font-bold text-[#001F3F] flex items-center gap-2">
                <FileText className="w-5 h-5" /> Các báo cáo mới nộp
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-500 font-medium">
                  <tr>
                    <th className="px-6 py-3">Sinh Viên</th>
                    <th className="px-6 py-3">Tên Báo Cáo</th>
                    <th className="px-6 py-3 text-right">Thời gian</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {recentReports.map((report) => (
                    <tr key={report.id} className="hover:bg-blue-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <button onClick={() => handleClickStudentName(report.id)} className="flex items-center gap-3 font-bold text-[#001F3F] hover:text-blue-600 hover:underline transition-all">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-blue-100 text-blue-700 text-xs">{report.studentName.charAt(0)}</AvatarFallback>
                          </Avatar>
                          {report.studentName}
                        </button>
                      </td>
                      <td className="px-6 py-4 text-gray-700">
                        {report.reportTitle}
                        {report.status === "new" && <Badge className="ml-2 bg-red-100 text-red-600 border-none px-2 py-0.5 text-[10px] h-5">Mới</Badge>}
                      </td>
                      <td className="px-6 py-4 text-right text-gray-500">{report.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Thông báo */}
        <div>
          <Card className="h-full border-none shadow-sm flex flex-col">
            <div className="p-6 border-b">
              <h2 className="text-lg font-bold text-[#001F3F] flex items-center gap-2">
                <Bell className="w-5 h-5" /> Những thông báo quan trọng
              </h2>
            </div>

            <div className="flex-1 p-2">
              {notifications.map((notif) => (
                <div key={notif.id} onClick={() => handleViewNotificationDetail(notif)} className="p-4 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors group border-b last:border-0 border-gray-50">
                  <div className="flex items-start gap-3">
                    <div className="mt-1.5 min-w-[8px] h-[8px] rounded-full bg-red-500 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-800 text-sm group-hover:text-blue-700 leading-snug">{notif.title}</h4>
                      <p className="text-xs text-gray-400 mt-1">{notif.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t mt-auto">
              <Button variant="outline" className="w-full text-[#001F3F] border-gray-200 hover:bg-blue-50" onClick={handleViewAllNotifications}>
                Xem tất cả các thông báo
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* MODAL CHI TIẾT */}
      {selectedNotification && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 relative animate-in zoom-in-95 duration-200">
            <button onClick={() => setSelectedNotification(null)} className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded-full text-gray-500">
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="bg-red-100 p-2 rounded-lg">
                <Bell className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#001F3F]">Chi tiết thông báo</h3>
                <p className="text-xs text-gray-500">{selectedNotification.date}</p>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 mb-6">
              <h4 className="font-bold text-gray-800 mb-2">{selectedNotification.title}</h4>
              <p className="text-sm text-gray-600 leading-relaxed">{selectedNotification.content}</p>
            </div>

            <Button onClick={() => setSelectedNotification(null)} className="w-full bg-[#001F3F] text-white">
              Đóng
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
