import { useState } from "react";
import { Building2, Mail, Globe, Phone, Users, Briefcase, FileText, MapPin, Save, Camera, QrCode, CheckCircle2, X, CreditCard, ArrowUpCircle } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";

export default function BusinessInfo() {
  const [logo, setLogo] = useState<string>("https://via.placeholder.com/150");
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [currentPlan, setCurrentPlan] = useState("Basic"); // Trạng thái ban đầu là cơ bản

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setLogo(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleConfirmPayment = () => {
    // Mô phỏng quá trình nâng cấp
    setCurrentPlan("Pro");
    setIsUpgradeModalOpen(false);
    alert("Nâng cấp Gói nâng cao thành công! Tài khoản của bạn đã được kích hoạt đầy đủ tính năng.");
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="flex justify-between items-center border-b pb-4">
        <h2 className="text-2xl font-bold text-[#001F3F]">Thông tin công ty</h2>
        <Button onClick={() => alert("Đã lưu thông tin giới thiệu!")} className="bg-[#001F3F] text-white px-8 py-6 rounded-2xl font-bold hover:bg-blue-900 shadow-lg transition-all">
          <Save className="w-5 h-5 mr-2" /> Lưu thông tin
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
        {/* CỘT TRÁI: LOGO & QR */}
        <div className="space-y-6">
          <Card className="p-6 flex flex-col items-center border-none shadow-sm rounded-[32px] bg-white">
            <div className="relative group">
              <div className="w-40 h-40 rounded-3xl overflow-hidden border-4 border-gray-100 shadow-inner">
                <img src={logo} alt="Company Logo" className="w-full h-full object-cover" />
              </div>
              <label className="absolute bottom-2 right-2 p-3 bg-[#001F3F] text-white rounded-2xl cursor-pointer hover:scale-110 transition-all shadow-xl">
                <Camera className="w-5 h-5" />
                <input type="file" className="hidden" onChange={handleLogoChange} />
              </label>
            </div>
            <p className="mt-4 font-bold text-[#001F3F]">Logo doanh nghiệp</p>
          </Card>

          <Card className="p-6 bg-gray-50 border-none rounded-[32px] flex flex-col items-center border border-gray-100 shadow-sm">
            <div className="p-4 bg-white rounded-2xl shadow-sm text-[#001F3F]">
              <QrCode className="w-32 h-32" />
            </div>
            <p className="mt-4 text-[11px] font-bold uppercase text-gray-500 tracking-[0.1em]">Mã QR định danh</p>
          </Card>
        </div>

        {/* CỘT PHẢI: FORM THÔNG TIN */}
        <div className="md:col-span-2 space-y-6">
          <Card className="p-8 border-none shadow-sm rounded-[32px] space-y-6 bg-white">
            {/* Tên công ty - READ ONLY */}
            <div className="flex items-center gap-4 border-b pb-6">
              <div className="p-3 bg-[#001F3F] text-white rounded-xl">
                <Building2 className="w-6 h-6" />
              </div>
              <div className="flex-1 space-y-2">
                <label className="block text-[14px] font-bold text-black ml-1">Tên công ty (Cố định)</label>
                <input readOnly defaultValue="CÔNG TY CỔ PHẦN CÔNG NGHỆ SMART INTERNSHIP" className="w-full text-xl font-bold text-[#001F3F] bg-gray-50 p-2 rounded-lg outline-none cursor-default" />
              </div>
            </div>

            {/* Giới thiệu - EDITABLE */}
            <div className="space-y-3">
              <label className="block text-[14px] font-bold text-black ml-1 mb-2">Giới thiệu ngắn gọn</label>
              <textarea rows={3} className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-1 focus:ring-[#001F3F]/20 font-medium border border-transparent focus:border-gray-200" placeholder="Nhập mô tả..." />
            </div>

            {/* Thông tin liên hệ - READ ONLY (ngoại trừ quy mô) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8 pt-2">
              <div className="space-y-3">
                <label className="block text-[14px] font-bold text-black ml-1 mb-2">Email</label>
                <input readOnly defaultValue="hr@smartinternship.vn" className="w-full p-4 bg-gray-100 rounded-2xl outline-none font-semibold text-gray-500 cursor-default" />
              </div>
              <div className="space-y-3">
                <label className="block text-[14px] font-bold text-black ml-1 mb-2">Website</label>
                <input readOnly defaultValue="www.smartinternship.vn" className="w-full p-4 bg-gray-100 rounded-2xl outline-none font-semibold text-gray-500 cursor-default" />
              </div>
              <div className="space-y-3">
                <label className="block text-[14px] font-bold text-black ml-1 mb-2">Số điện thoại</label>
                <input readOnly defaultValue="024.3756.8888" className="w-full p-4 bg-gray-100 rounded-2xl outline-none font-semibold text-gray-500 cursor-default" />
              </div>
              <div className="space-y-3">
                <label className="block text-[14px] font-bold text-black ml-1 mb-2">Quy mô công ty</label>
                <input type="text" placeholder="50-100 nhân viên" className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-semibold text-[#001F3F] border border-transparent focus:border-gray-200" />
              </div>
            </div>

            {/* Gói dịch vụ - MÔ PHỎNG NÂNG CẤP */}
            <div className="pt-4 space-y-4">
              <label className="block text-[14px] font-bold text-black ml-1 mb-2">Gói dịch vụ hiện tại</label>
              <div className="flex gap-4">
                {/* Thẻ Gói Cơ Bản */}
                <div className={`flex-1 p-4 rounded-2xl border-2 transition-all ${currentPlan === "Basic" ? "border-[#001F3F] bg-blue-50/30" : "border-gray-100 opacity-50"}`}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-[#001F3F]">Gói cơ bản</span>
                    <Badge className="bg-[#001F3F] text-white">FREE</Badge>
                  </div>
                </div>

                {/* Thẻ Gói Nâng Cao */}
                <div
                  onClick={() => currentPlan === "Basic" && setIsUpgradeModalOpen(true)}
                  className={`flex-1 p-4 rounded-2xl border-2 transition-all flex justify-between items-center cursor-pointer group ${currentPlan === "Pro" ? "border-green-500 bg-green-50" : "border-gray-100 hover:border-blue-400 bg-white"}`}
                >
                  <div className="flex flex-col">
                    <span className={`font-bold ${currentPlan === "Pro" ? "text-green-600" : "text-gray-500"}`}>Gói nâng cao</span>
                    {currentPlan === "Basic" && <span className="text-[10px] text-blue-600 font-bold underline">Nâng cấp ngay - 100k/tháng</span>}
                  </div>
                  {currentPlan === "Pro" ? (
                    <div className="flex items-center gap-1 text-green-600 font-bold text-xs">
                      <CheckCircle2 className="w-4 h-4" /> Đang dùng
                    </div>
                  ) : (
                    <Badge className="bg-blue-600 text-white border-none">PRO</Badge>
                  )}
                </div>
              </div>
            </div>

            {/* Thông tin pháp lý - READ ONLY */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8 pt-6 border-t border-dashed">
              <div className="space-y-3">
                <label className="block text-[14px] font-bold text-black ml-1 mb-2">Lĩnh vực</label>
                <input type="text" placeholder="Công nghệ thông tin" className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-semibold text-[#001F3F]" />
              </div>
              <div className="space-y-3">
                <label className="block text-[14px] font-bold text-black ml-1 mb-2">Mã số kinh doanh</label>
                <input readOnly defaultValue="0102345678" className="w-full p-4 bg-gray-100 rounded-2xl outline-none font-semibold text-gray-500" />
              </div>
              <div className="col-span-2 space-y-3">
                <label className="block text-[14px] font-bold text-black ml-1 mb-2">Địa chỉ theo ĐKKD</label>
                <input readOnly defaultValue="Số 1 Đại Cồ Việt, Hai Bà Trưng, Hà Nội" className="w-full p-4 bg-gray-100 rounded-2xl outline-none font-semibold text-gray-500" />
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* --- POPUP MÔ PHỎNG THANH TOÁN --- */}
      {isUpgradeModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#001F3F]/60 backdrop-blur-md" onClick={() => setIsUpgradeModalOpen(false)}></div>
          <Card className="relative w-full max-w-md bg-white rounded-[40px] p-10 shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-[#001F3F]">Xác nhận nâng cấp</h3>
              <button onClick={() => setIsUpgradeModalOpen(false)} className="text-gray-400 hover:text-black">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-blue-50 rounded-3xl border border-blue-100 text-center">
                <p className="text-sm font-bold text-gray-500 mb-2">Gói Nâng Cao (Pro)</p>
                <p className="text-4xl font-black text-blue-600">100.000 VNĐ</p>
                <p className="text-[10px] text-blue-400 mt-2 italic">* Áp dụng cho 01 tháng sử dụng</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 border border-gray-100 rounded-2xl bg-gray-50">
                  <CreditCard className="w-8 h-8 text-[#001F3F]" />
                  <div className="text-left">
                    <p className="text-xs font-bold text-black">Thanh toán chuyển khoản</p>
                    <p className="text-[10px] text-gray-400">Tài khoản sẽ được nâng cấp ngay lập tức</p>
                  </div>
                </div>
                <Button onClick={handleConfirmPayment} className="w-full bg-[#001F3F] text-white py-8 rounded-[24px] font-bold text-lg shadow-xl hover:bg-[#001830]">
                  XÁC NHẬN THANH TOÁN
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
