import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Badge } from "../../components/ui/badge";
import { Plus, QrCode, Upload, Save, Send, ArrowLeft, Eye, PenLine } from "lucide-react";
import { toast } from "sonner";

// Dữ liệu mẫu (Đã đổi địa chỉ thành Hà Nội)
const INITIAL_DATA = [
  {
    id: 1,
    title: "Thực Tập Sinh ReactJS",
    company: "FPT Software",
    status: "Draft",
    updatedAt: "20/12/2025",
    fullName: "Nguyễn Văn A",
    email: "nguyenvana@university.edu.vn",
    phone: "0987654321",
    skills: "React, JS",
    experience: "Chưa có",
    address: "Hà Nội",
    dob: "2003-01-01",
    jobTitle: "Thực Tập Sinh ReactJS",
  },
];

const DEFAULT_FORM = {
  fullName: "Nguyễn Văn A",
  dob: "2003-01-01",
  gender: "Nam",
  phone: "0987654321",
  email: "nguyenvana@university.edu.vn",
  address: "Hà Nội",
  skills: "React, TypeScript, TailwindCSS",
  experience: "Đã từng làm project quản lý sinh viên...",
  jobTitle: "Thực Tập Sinh Frontend",
  company: "FPT Software",
};

export default function StudentApplications() {
  const navigate = useNavigate();
  const location = useLocation();

  // 1. NHẬN DỮ LIỆU TỪ LỊCH SỬ
  const incomingApp = location.state?.appToEdit;
  const isFromHistory = useRef(!!incomingApp);

  // 2. KHỞI TẠO STATE
  const [applications, setApplications] = useState<any[]>(() => {
    const savedData = localStorage.getItem("studentApplications");
    return savedData ? JSON.parse(savedData) : INITIAL_DATA;
  });

  const [isFormOpen, setIsFormOpen] = useState(!!incomingApp);
  const [currentAppId, setCurrentAppId] = useState<number | null>(incomingApp?.id || null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const [formData, setFormData] = useState(() => {
    if (incomingApp) {
      return {
        ...DEFAULT_FORM,
        ...incomingApp,
        jobTitle: incomingApp.title,
        company: incomingApp.company,
      };
    }
    return DEFAULT_FORM;
  });

  useEffect(() => {
    if (incomingApp) {
      window.history.replaceState({}, document.title);
    }
  }, [incomingApp]);

  const saveToStorage = (newData: any[]) => {
    setApplications(newData);
    localStorage.setItem("studentApplications", JSON.stringify(newData));
  };

  const handleCreateNew = () => {
    isFromHistory.current = false;
    setCurrentAppId(null);
    setFormData(DEFAULT_FORM);
    setIsFormOpen(true);
  };

  const handleViewDetail = (app: any) => {
    isFromHistory.current = false;
    setCurrentAppId(app.id);
    setFormData({ ...DEFAULT_FORM, ...app, jobTitle: app.title, company: app.company });
    setIsFormOpen(true);
  };

  const handleBack = () => {
    if (isFromHistory.current) {
      navigate("/student/history");
    } else {
      setIsFormOpen(false);
    }
  };

  const currentAppStatus = currentAppId ? applications.find((app) => app.id === currentAppId)?.status || (incomingApp ? incomingApp.status : "Draft") : "Draft";
  const isEditable = currentAppStatus === "Draft";

  const handleSaveDraft = () => {
    const today = new Date().toLocaleDateString("vi-VN");
    const commonData = { ...formData, updatedAt: today, title: formData.jobTitle };
    let newData;

    if (currentAppId) {
      const exists = applications.some((app) => app.id === currentAppId);
      if (exists) {
        newData = applications.map((app) => (app.id === currentAppId ? { ...app, ...commonData } : app));
      } else {
        newData = [{ ...commonData, id: currentAppId, status: "Draft" }, ...applications];
      }
    } else {
      const newId = Date.now();
      newData = [{ ...commonData, id: newId, status: "Draft" }, ...applications];
      setCurrentAppId(newId);
    }
    saveToStorage(newData);
    toast.success("Lưu hồ sơ nháp thành công");
  };

  const confirmSubmit = () => {
    const today = new Date().toLocaleDateString("vi-VN");
    const commonData = { ...formData, updatedAt: today, title: formData.jobTitle, status: "Pending" };
    let newData;

    if (currentAppId) {
      const exists = applications.some((app) => app.id === currentAppId);
      if (exists) {
        newData = applications.map((app) => (app.id === currentAppId ? { ...app, ...commonData } : app));
      } else {
        newData = [{ ...commonData, id: currentAppId }, ...applications];
      }
    } else {
      newData = [{ ...commonData, id: Date.now() }, ...applications];
    }
    saveToStorage(newData);
    toast.success("Gửi hồ sơ thành công! Hồ sơ đang chờ xét duyệt.");
    setShowConfirmModal(false);

    if (isFromHistory.current) {
      navigate("/student/history");
    } else {
      setIsFormOpen(false);
    }
  };

  if (isFormOpen) {
    return (
      <div className="animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-6">
          <Button variant="ghost" onClick={handleBack} className="gap-2 text-gray-600">
            <ArrowLeft className="w-4 h-4" /> Quay lại
          </Button>
          <h1 className="text-2xl font-bold text-[#001F3F]">{isEditable ? "Soạn Hồ Sơ Ứng Tuyển" : "Chi Tiết Hồ Sơ"}</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 p-6 shadow-sm">
            <h3 className="font-bold text-lg mb-4 border-b pb-2">Thông Tin Ứng Tuyển</h3>
            <div className="grid grid-cols-2 gap-4 mb-6 bg-gray-50 p-4 rounded-lg border">
              <div>
                <Label className="text-gray-500 text-xs">Vị Trí</Label>
                <p className="font-bold">{formData.jobTitle}</p>
              </div>
              <div>
                <Label className="text-gray-500 text-xs">Công Ty</Label>
                <p className="font-bold">{formData.company}</p>
              </div>
            </div>

            <h3 className="font-bold text-lg mb-4 border-b pb-2">Thông Tin Cá Nhân</h3>
            <div className="grid md:grid-cols-2 gap-4 space-y-2">
              {/* CÁC TRƯỜNG CƠ BẢN BỊ KHÓA CỨNG (Luôn disabled) */}
              <div>
                <Label>
                  Họ Tên <span className="text-red-500">*</span>
                </Label>
                <Input value={formData.fullName} disabled className="bg-gray-100 cursor-not-allowed" />
              </div>
              <div>
                <Label>
                  Ngày Sinh <span className="text-red-500">*</span>
                </Label>
                <Input type="date" value={formData.dob} disabled className="bg-gray-100 cursor-not-allowed" />
              </div>
              <div>
                <Label>
                  Số Điện Thoại <span className="text-red-500">*</span>
                </Label>
                <Input value={formData.phone} disabled className="bg-gray-100 cursor-not-allowed" />
              </div>
              <div>
                <Label>
                  Email <span className="text-red-500">*</span>
                </Label>
                <Input value={formData.email} disabled className="bg-gray-100 cursor-not-allowed" />
              </div>

              {/* CÁC TRƯỜNG ĐƯỢC PHÉP SỬA (Nếu đang ở chế độ sửa) */}
              <div className="md:col-span-2">
                <Label>Địa Chỉ Hiện Tại</Label>
                <Input value={formData.address} disabled={!isEditable} onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
              </div>
              <div className="md:col-span-2">
                <Label>Kỹ Năng</Label>
                <Textarea value={formData.skills} disabled={!isEditable} onChange={(e) => setFormData({ ...formData, skills: e.target.value })} />
              </div>
              <div className="md:col-span-2">
                <Label>Kinh Nghiệm</Label>
                <Textarea rows={4} value={formData.experience} disabled={!isEditable} onChange={(e) => setFormData({ ...formData, experience: e.target.value })} />
              </div>
            </div>

            {isEditable && (
              <div className="flex justify-end gap-3 mt-8 pt-4 border-t">
                <Button variant="outline" onClick={handleSaveDraft} className="gap-2">
                  <Save className="w-4 h-4" /> Lưu Nháp
                </Button>
                <Button onClick={() => setShowConfirmModal(true)} className="gap-2 bg-[#001F3F] text-white">
                  <Send className="w-4 h-4" /> Đăng Hồ Sơ
                </Button>
              </div>
            )}
            {!isEditable && <div className="mt-6 p-4 bg-gray-50 text-gray-600 rounded-md text-sm text-center border">Hồ sơ đã nộp, chỉ có thể xem lại.</div>}
          </Card>

          <div className="space-y-6">
            <Card className="p-6 text-center shadow-sm">
              <Label className="block mb-4 font-bold">Ảnh Hồ Sơ</Label>
              <div className="w-32 h-32 bg-gray-50 rounded-full mx-auto flex items-center justify-center mb-4 border-2 border-dashed">
                <span className="text-gray-400">Preview</span>
              </div>
              {isEditable && (
                <Button variant="outline" size="sm" className="w-full gap-2">
                  <Upload className="w-4 h-4" /> Tải Ảnh
                </Button>
              )}
            </Card>
            <Card className="p-6 text-center shadow-sm">
              <Label className="block mb-4 font-bold">Mã QR Định Danh</Label>
              <div className="bg-white p-4 rounded-lg inline-block border">
                <QrCode className="w-24 h-24 text-gray-800" />
              </div>
            </Card>
          </div>
        </div>

        {showConfirmModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-xl">
              <h3 className="text-xl font-bold text-[#001F3F] mb-2">Xác nhận nộp?</h3>
              <p className="text-gray-600 mb-6">
                Hồ sơ sau khi nộp sẽ được ghi vào Blockchain và <strong>không thể sửa</strong>.
              </p>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setShowConfirmModal(false)}>
                  Hủy
                </Button>
                <Button className="bg-[#001F3F] text-white" onClick={confirmSubmit}>
                  Xác nhận
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#001F3F]">Hồ Sơ Thực Tập</h1>
          <p className="text-gray-600 mt-2">Quản lý các hồ sơ bạn đang soạn thảo</p>
        </div>
        <Button onClick={handleCreateNew} className="bg-[#001F3F] text-white">
          <Plus className="w-4 h-4 mr-2" /> Tạo Hồ Sơ Mới
        </Button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {applications
          .filter((app) => app.status === "Draft" || app.status === "Pending")
          .map((app) => (
            <Card key={app.id} className="p-6 hover:shadow-md transition-shadow shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{app.title}</h3>
                  <p className="text-sm text-gray-500">{app.company}</p>
                </div>
                <Badge variant="outline" className={app.status === "Draft" ? "bg-gray-100" : "bg-yellow-50 text-yellow-700"}>
                  {app.status === "Draft" ? "Bản Nháp" : "Chờ Duyệt"}
                </Badge>
              </div>
              <div className="flex items-center justify-between mt-4">
                <span className="text-xs text-gray-400">Cập nhật: {app.updatedAt}</span>
                <Button size="sm" variant="outline" onClick={() => handleViewDetail(app)} className="gap-2">
                  <PenLine className="w-3 h-3" /> {app.status === "Draft" ? "Chỉnh Sửa" : "Xem Chi Tiết"}
                </Button>
              </div>
            </Card>
          ))}
        {applications.filter((app) => app.status === "Draft" || app.status === "Pending").length === 0 && <div className="col-span-2 text-center py-10 text-gray-500 border border-dashed rounded-lg">Bạn chưa có hồ sơ nào.</div>}
      </div>
    </div>
  );
}
