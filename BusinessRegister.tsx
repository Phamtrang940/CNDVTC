import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Checkbox } from "../../components/ui/checkbox";
import { Building2, ArrowLeft, Check, QrCode } from "lucide-react";
import { toast } from "sonner";

export default function BusinessRegister() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    companyName: "",
    email: "",
    phone: "",
    package: "",
    terms: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.package === "basic") {
      toast.success("Đăng ký thành công!");
      setTimeout(() => navigate("/login/business"), 1500);
    } else {
      setStep(2);
    }
  };

  const handlePayment = () => {
    toast.success("Xác nhận thanh toán thành công!");
    setTimeout(() => navigate("/login/business"), 1500);
  };

  // --- GIAO DIỆN BƯỚC 2: THANH TOÁN (KHUNG NHỎ) ---
  if (step === 2) {
    return (
      <div className="min-h-screen bg-[#F0F4F8] flex items-center justify-center p-4 font-['Nunito_Sans']">
        <Card className="w-full max-w-[420px] p-8 shadow-2xl rounded-[32px] border-none animate-in fade-in zoom-in-95 duration-500 bg-white">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-500" />
            </div>
            <h1 className="text-xl font-bold text-[#001F3F]">Thanh toán nâng cấp</h1>
            <p className="text-gray-400 text-xs mt-1">Quét mã QR để hoàn tất đăng ký gói Premium</p>
          </div>

          <div className="bg-gray-50 rounded-[24px] p-6 mb-6 border border-gray-100 flex flex-col items-center">
            <div className="p-3 bg-white rounded-xl shadow-sm mb-4 border border-gray-50">
              <QrCode className="w-32 h-32 text-[#001F3F]" />
            </div>
            <div className="text-center">
              <p className="text-[11px] font-bold text-gray-400 mb-1">Số tiền thanh toán</p>
              <p className="text-2xl font-black text-[#001F3F]">100.000 VNĐ</p>
            </div>
          </div>

          <div className="space-y-3">
            <Button className="w-full bg-[#001F3F] hover:bg-[#001830] text-white py-6 rounded-xl font-bold transition-all shadow-lg" onClick={handlePayment}>
              Xác nhận đã thanh toán
            </Button>
            <Button variant="ghost" className="w-full text-gray-400 text-xs font-bold" onClick={() => setStep(1)}>
              Quay lại chỉnh sửa
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  // --- GIAO DIỆN BƯỚC 1: ĐĂNG KÝ (KHUNG NHỎ) ---
  return (
    <div className="min-h-screen bg-[#F0F4F8] flex items-center justify-center p-4 font-['Nunito_Sans']">
      <Card className="w-full max-w-[450px] p-10 shadow-2xl rounded-[32px] border-none animate-in fade-in duration-500 bg-white">
        <button onClick={() => navigate("/")} className="flex items-center text-gray-400 hover:text-[#001F3F] transition-colors mb-6 font-bold text-xs mx-auto">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Quay lại
        </button>

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#E8F0FE] rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-50">
            <Building2 className="w-8 h-8 text-[#3b82f6]" />
          </div>
          <h1 className="text-2xl font-bold text-[#001F3F] tracking-tight">Đăng ký Doanh nghiệp</h1>
          <p className="text-gray-400 text-xs font-semibold mt-1">Nhập thông tin tài khoản của bạn</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="companyName" className="text-[13px] font-bold text-black ml-1">
              Tên doanh nghiệp
            </Label>
            <Input
              id="companyName"
              placeholder="VD: Công ty Smart Internship"
              className="h-12 bg-gray-50 border-none rounded-xl px-4 focus:ring-1 focus:ring-[#001F3F]/20 font-semibold text-sm"
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-[13px] font-bold text-black ml-1">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="company@email.com"
              className="h-12 bg-gray-50 border-none rounded-xl px-4 focus:ring-1 focus:ring-[#001F3F]/20 font-semibold text-sm"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-[13px] font-bold text-black ml-1">
              Số điện thoại
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="09xx xxx xxx"
              className="h-12 bg-gray-50 border-none rounded-xl px-4 focus:ring-1 focus:ring-[#001F3F]/20 font-semibold text-sm"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[13px] font-bold text-black ml-1">Gói dịch vụ</Label>
            <Select value={formData.package} onValueChange={(value) => setFormData({ ...formData, package: value })}>
              <SelectTrigger className="h-12 bg-gray-50 border-none rounded-xl px-4 font-bold text-[#001F3F] text-sm">
                <SelectValue placeholder="Chọn gói dịch vụ" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-none shadow-xl">
                <SelectItem value="basic" className="py-3 font-bold text-[#001F3F] cursor-pointer">
                  Gói Cơ Bản (Miễn phí)
                </SelectItem>
                <SelectItem value="premium" className="py-3 font-bold text-[#001F3F] cursor-pointer">
                  Gói Premium (100.000đ/tháng)
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-3 py-1">
            <Checkbox id="terms" checked={formData.terms} onCheckedChange={(checked) => setFormData({ ...formData, terms: checked as boolean })} required className="w-4 h-4 border-gray-300 data-[state=checked]:bg-[#001F3F] rounded" />
            <label htmlFor="terms" className="text-[11px] font-bold text-gray-400 cursor-pointer">
              Tôi đồng ý với điều khoản sử dụng
            </label>
          </div>

          <div className="pt-2">
            <Button type="submit" className="w-full bg-[#001F3F] hover:bg-[#001830] text-white py-6 rounded-xl font-bold text-base shadow-lg transition-transform active:scale-[0.98]">
              Đăng Ký
            </Button>

            <div className="text-center mt-6 text-xs font-bold text-gray-400">
              Đã có tài khoản?{" "}
              <button type="button" onClick={() => navigate("/login/business")} className="text-[#001F3F] hover:underline">
                Đăng nhập
              </button>
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}
