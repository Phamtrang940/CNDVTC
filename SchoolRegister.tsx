import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Checkbox } from '../../components/ui/checkbox';
import { GraduationCap, ArrowLeft, Mail, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';

export default function SchoolRegister() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    schoolName: '',
    email: '',
    phone: '',
    package: '',
    contactMethod: '',
    terms: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Đăng ký tư vấn thành công! Chúng tôi sẽ liên hệ lại sớm nhất.');
    setTimeout(() => navigate('/'), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center p-6">
      <Card className="w-full max-w-2xl p-8">
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Quay lại
        </Button>

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <GraduationCap className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Đăng Ký Tư Vấn Nhà Trường</h1>
          <p className="text-gray-600">Điền thông tin để được tư vấn chi tiết</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label htmlFor="schoolName">Tên Trường *</Label>
            <Input
              id="schoolName"
              placeholder="VD: Đại học Kinh Tế TP.HCM"
              value={formData.schoolName}
              onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
              required
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                placeholder="contact@university.edu.vn"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            <div>
              <Label htmlFor="phone">Số Điện Thoại *</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="0123456789"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <Label>Gói Dịch Vụ Quan Tâm *</Label>
            <Select
              value={formData.package}
              onValueChange={(value) => setFormData({ ...formData, package: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Chọn gói dịch vụ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="standard">Gói Standard</SelectItem>
                <SelectItem value="professional">Gói Professional</SelectItem>
                <SelectItem value="enterprise">Gói Enterprise</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Phương Thức Tư Vấn *</Label>
            <div className="grid grid-cols-2 gap-4 mt-2">
              <Card
                className={`p-4 cursor-pointer border-2 transition-all ${
                  formData.contactMethod === 'email' ? 'border-blue-500 bg-blue-50' : ''
                }`}
                onClick={() => setFormData({ ...formData, contactMethod: 'email' })}
              >
                <div className="flex flex-col items-center gap-2">
                  <Mail className="w-8 h-8 text-blue-600" />
                  <span className="font-semibold">Email</span>
                </div>
              </Card>

              <Card
                className={`p-4 cursor-pointer border-2 transition-all ${
                  formData.contactMethod === 'zalo' ? 'border-blue-500 bg-blue-50' : ''
                }`}
                onClick={() => setFormData({ ...formData, contactMethod: 'zalo' })}
              >
                <div className="flex flex-col items-center gap-2">
                  <MessageSquare className="w-8 h-8 text-blue-600" />
                  <span className="font-semibold">Zalo</span>
                </div>
              </Card>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Checkbox
              id="terms"
              checked={formData.terms}
              onCheckedChange={(checked) => setFormData({ ...formData, terms: checked as boolean })}
              required
            />
            <label htmlFor="terms" className="text-sm text-gray-600 cursor-pointer">
              Tôi đồng ý với điều khoản sử dụng và chính sách bảo mật
            </label>
          </div>

          <Button type="submit" className="w-full">
            Đăng Ký Tư Vấn
          </Button>
        </form>
      </Card>
    </div>
  );
}
