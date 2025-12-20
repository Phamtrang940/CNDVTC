import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { GraduationCap, Building2, Shield, Zap, Users, CreditCard, BarChart3, Linkedin, Twitter, Facebook, Mail, Phone, MapPin, CheckCircle2, Brain, Network } from "lucide-react";
import { toast } from "sonner";

export default function LandingPage() {
  const navigate = useNavigate();
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    role: "",
    message: "",
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Đã gửi thành công! Chúng tôi sẽ liên hệ lại sớm.");
    setContactForm({ name: "", email: "", role: "", message: "" });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#011427] border-b shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              <GraduationCap className="w-8 h-8 text-white" />
              <span className="text-2xl font-bold text-white">Smart Internship</span>
            </div>

            <nav className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection("home")} className="text-white hover:text-blue-600 transition">
                Trang chủ
              </button>
              <button onClick={() => scrollToSection("intro")} className="text-white hover:text-blue-600 transition">
                Giới thiệu
              </button>
              <button onClick={() => scrollToSection("benefits")} className="text-white hover:text-blue-600 transition">
                Lợi ích
              </button>
              <button onClick={() => scrollToSection("contact")} className="text-white hover:text-blue-600 transition">
                Liên hệ
              </button>
            </nav>

            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => navigate("/login")}>
                Đăng nhập
              </Button>
              <Button onClick={() => navigate("/register/business")}>Đăng ký</Button>
            </div>
          </div>
        </div>
      </header>
      {/* Hero Banner */}
      <section id="home" className="py-20 px-6">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-black">Smart Internship</h1>
          <p className="text-2xl md:text-3xl font-bold text-black">Nền tảng quản lý thực tập minh bạch với AI & Blockchain</p>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">Cổng kết nối giữa ba bên: nhà trường, doanh nghiệp và sinh viên</p>
          <Button size="lg" className="text-lg px-8 py-6" onClick={() => navigate("/register/business")}>
            Bắt đầu ngay
          </Button>
        </div>
      </section>
      {/* Introduction Section */}
      <section id="intro" className="py-20 px-6 bg-white">
        <div className="container mx-auto">
          <h2 className="text-4xl font-extrabold text-center mb-4">Giới thiệu về Smart Internship</h2>
          <p className="text-base text-gray-600 text-center mb-14 max-w-4xl mx-auto">
            Hệ thống quản lý thực tập sử dụng AI phân tích dữ liệu thực tập, mileston theo tuần, hỗ trợ sinh báo cáo, phản hồi về quá trình thực tập một cách minh bạch và khách quan, kết hợp với blockchain để chứng thực hồ sơ, ngăn chặn tình trạng
            giả mạo hồ sơ.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <GraduationCap className="w-8 h-8 text-[#001F3F]" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Cho sinh viên</h3>
              <p className="text-gray-600">Xây dựng hồ sơ ứng tuyển minh bạch được xác thực qua blockchain</p>
            </Card>

            <Card className="p-8 text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Building2 className="w-8 h-8 text-[#001F3F]" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Cho doanh nghiệp</h3>
              <p className="text-gray-600">Tuyển dụng với hồ sơ đã được xác thực, quản lý thực tập sinh hiệu quả</p>
            </Card>

            <Card className="p-8 text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-[#001F3F]" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Cho nhà trường</h3>
              <p className="text-gray-600">Quản lý tập trung toàn bộ quá trình thực tập của sinh viên</p>
            </Card>
          </div>
        </div>
      </section>
      {/* Benefits Section */}
      <section id="benefits" className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-extrabold text-center mb-16">Lợi ích của Smart Internship</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-[#001F3F]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Minh bạch dữ liệu</h3>
                  <p className="text-gray-600">Blockchain ngăn chặn tình trạng chỉnh sửa hồ sơ sai sự thật </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Brain className="w-6 h-6 text-[#001F3F]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Đánh giá tự động</h3>
                  <p className="text-gray-600">AI giảm thiểu sự chủ quan trong đánh giá</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Network className="w-6 h-6 text-[#001F3F]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Kết nối dễ dàng</h3>
                  <p className="text-gray-600">Liên kết giữa nhà trường - doanh nghiệp - sinh viên</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CreditCard className="w-6 h-6 text-[#001F3F]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Thanh toán an toàn</h3>
                  <p className="text-gray-600">Smart contracts đảm bảo giao dịch minh bạch</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <BarChart3 className="w-6 h-6 text-[#001F3F]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Dashboard thời gian thực</h3>
                  <p className="text-gray-600">Theo dõi tiến độ mọi lúc mọi nơi</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-[#001F3F]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Tự động hóa</h3>
                  <p className="text-gray-600">Giảm công việc thủ công, tăng hiệu quả</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Phần Công Nghệ Sử Dụng - Giao diện thẻ bài mới */}
          <div className="mt-40 max-w-6xl mx-auto">
            {/* Tiêu đề chính */}
            <h2 className="text-3xl md:text-4xl font-extrabold text-center text-slate-900 mb-12">Công nghệ áp dụng</h2>

            {/* Lưới 3 cột chứa các thẻ */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* THẺ 1: AI & Machine Learning */}
              <Card className="p-6 flex flex-col items-center text-center hover:shadow-lg transition-shadow border-slate-200/60 bg-white rounded-2xl">
                <div className="p-4 bg-blue-100 rounded-full text-[#001F3F] mb-4">
                  {/* Icon AI */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-brain-circuit">
                    <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
                    <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
                    <path d="M15 13a3 3 0 1 0-6 0" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">AI & Machine Learning</h3>
                <p className="text-slate-600">Tự động phân tích dữ liệu, đánh giá hiệu suất thực tập sinh một cách khách quan và chính xác.</p>
              </Card>

              {/* THẺ 2: Blockchain */}
              <Card className="p-6 flex flex-col items-center text-center hover:shadow-lg transition-shadow border-slate-200/60 bg-white rounded-2xl">
                <div className="p-4 bg-blue-100 rounded-full text-[#001F3F] mb-4">
                  {/* Icon Blockchain */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-blocks">
                    <rect width="7" height="7" x="14" y="3" rx="1" />
                    <path d="M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Công Nghệ Blockchain</h3>
                <p className="text-slate-600">Lưu trữ hồ sơ, chứng chỉ thực tập an toàn, minh bạch, không thể làm giả hay thay đổi.</p>
              </Card>

              {/* THẺ 3: Cloud Computing */}
              <Card className="p-6 flex flex-col items-center text-center hover:shadow-lg transition-shadow border-slate-200/60 bg-white rounded-2xl">
                <div className="p-4 bg-blue-100 rounded-full text-[#001F3F] mb-4">
                  {/* Icon Cloud */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-cloud-cog">
                    <path d="M20 16.2A4.5 4.5 0 0 0 17.5 8h-1.8A7 7 0 1 0 4 14.9" />
                    <circle cx="12" cy="17" r="3" />
                    <path d="m15.7 15.2-.9-.9" />
                    <path d="m12 13.4V11" />
                    <path d="m8.3 15.2.9-.9" />
                    <path d="m8.6 18.6-.9.9" />
                    <path d="m12 20.6V23" />
                    <path d="m15.7 18.6.9.9" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Cloud Computing</h3>
                <p className="text-slate-600">Hệ thống vận hành trên nền tảng đám mây, đảm bảo truy cập mọi lúc mọi nơi với tính bảo mật cao.</p>
              </Card>
            </div>
          </div>
        </div>
      </section>
      {/* Contact Section - Đã căn giữa */}
      <section id="contact" className="py-20 px-6 bg-white">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-10">Liên hệ với chúng tôi</h2>

          {/* Thay đổi grid thành max-w-2xl và mx-auto để căn giữa */}
          <div className="max-w-2xl mx-auto">
            <Card className="p-8 shadow-lg">
              {" "}
              {/* Thêm shadow-lg cho nổi bật */}
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name" className="text-base font-bold">
                    Tên
                  </Label>
                  <Input id="name" className="h-12 bg-slate-50" value={contactForm.name} onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })} required />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="email" className="text-base font-bold">
                    Email
                  </Label>
                  <Input id="email" type="email" className="h-12 bg-slate-50" value={contactForm.email} onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })} required />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="role" className="text-base font-bold">
                    Vai Trò
                  </Label>
                  <Select value={contactForm.role} onValueChange={(value) => setContactForm({ ...contactForm, role: value })}>
                    <SelectTrigger className="h-12 bg-slate-50">
                      <SelectValue placeholder="Chọn vai trò" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">Sinh Viên</SelectItem>
                      <SelectItem value="business">Doanh Nghiệp</SelectItem>
                      <SelectItem value="school">Nhà Trường</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-col gap-3">
                  <Label htmlFor="message" className="text-base font-bold">
                    Tin Nhắn
                  </Label>
                  <Textarea id="message" rows={5} className="bg-slate-50 p-4" value={contactForm.message} onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })} required />
                </div>

                <Button type="submit" className="w-full h-12 text-lg font-bold bg-[var(--primary)] text-white mt-4">
                  Gửi Tin Nhắn
                </Button>
              </form>
            </Card>
          </div>
          {/* Đã xóa phần thông tin liên hệ ở đây để bạn đưa xuống Footer */}
        </div>
      </section>

      {/* Footer - Phiên bản màu trắng sáng dễ đọc */}
      <footer className="bg-[#011427] text-white pt-16 pb-8 border-t border-slate-800">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Cột 1: Thương hiệu */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="bg-white p-2 rounded-lg">
                  {" "}
                  {/* Đổi nền icon thành trắng */}
                  <GraduationCap className="w-6 h-6 text-slate-950" /> {/* Icon màu đen cho nổi */}
                </div>
                <span className="text-2xl font-bold tracking-tight text-white">Smart Internship</span>
              </div>
              <p className="text-gray-300 leading-relaxed text-sm">
                {" "}
                {/* Đổi thành xám sáng */}
                Nền tảng quản lý thực tập minh bạch hàng đầu, ứng dụng sức mạnh của AI & Blockchain.
              </p>
            </div>

            {/* Cột 2: Liên Hệ */}
            <div>
              <h3 className="text-lg font-bold mb-6 text-white">Liên Hệ</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-gray-200">
                  <MapPin className="w-5 h-5 text-white shrink-0 mt-0.5" /> {/* Icon trắng */}
                  <span className="text-sm">Phường Quang Trung, Hà Nội, Việt Nam</span>
                </li>
                <li className="flex items-center gap-3 text-gray-200">
                  <Mail className="w-5 h-5 text-white shrink-0" />
                  <span className="text-sm">support@smartinternship.com</span>
                </li>
                <li className="flex items-center gap-3 text-gray-200">
                  <Phone className="w-5 h-5 text-white shrink-0" />
                  <span className="text-sm">0123.456.789</span>
                </li>
              </ul>
            </div>

            {/* Cột 3: Khám Phá */}
            <div>
              <h3 className="text-lg font-bold mb-6 text-white">Khám Phá</h3>
              <ul className="space-y-3">
                {["Giới Thiệu", "Lợi Ích", "Liên Hệ"].map((item, index) => (
                  <li key={index}>
                    <button className="text-gray-300 hover:text-white hover:underline transition-all duration-200 text-sm">{item}</button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cột 4: Kết Nối */}
            <div>
              <h3 className="text-lg font-bold mb-6 text-white">Kết Nối</h3>
              <div className="flex gap-4 mb-8">
                {/* Nút mạng xã hội: Viền trắng, icon trắng */}
                <a href="#" className="w-10 h-10 border border-gray-600 rounded-lg flex items-center justify-center text-white hover:bg-white hover:text-slate-950 transition-all">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 border border-gray-600 rounded-lg flex items-center justify-center text-white hover:bg-white hover:text-slate-950 transition-all">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 border border-gray-600 rounded-lg flex items-center justify-center text-white hover:bg-white hover:text-slate-950 transition-all">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>

              <div className="space-y-2 text-sm">
                <a href="#" className="block text-gray-400 hover:text-white transition">
                  Điều khoản sử dụng
                </a>
                <a href="#" className="block text-gray-400 hover:text-white transition">
                  Chính sách bảo mật
                </a>
              </div>
            </div>
          </div>

          {/* Dòng bản quyền */}
          <div className="border-t border-slate-800 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2025 Smart Internship Tracker. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
