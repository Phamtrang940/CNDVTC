import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Star } from 'lucide-react';

const mockEvaluations = [
  {
    id: 1,
    task: 'Hoàn thành module đăng nhập',
    score: 9,
    comment: 'Code chất lượng tốt, tuân thủ coding standards',
    suggestions: 'Nên cải thiện error handling',
    date: '2024-01-10'
  },
  {
    id: 2,
    task: 'Tham gia họp nhóm weekly',
    score: 8.5,
    comment: 'Tham gia tích cực, đóng góp ý kiến hay',
    suggestions: 'Cần chuẩn bị kỹ hơn trước buổi họp',
    date: '2024-01-12'
  }
];

export default function StudentEvaluation() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Đánh Giá Từ Doanh Nghiệp</h1>
        <p className="text-gray-600 mt-2">Xem feedback và điểm số của bạn</p>
      </div>

      <div className="space-y-4">
        {mockEvaluations.map((evaluation) => (
          <Card key={evaluation.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold mb-2">{evaluation.task}</h3>
                <p className="text-sm text-gray-500">{evaluation.date}</p>
              </div>
              <Badge className="bg-blue-100 text-blue-700 text-lg px-4 py-1">
                <Star className="w-4 h-4 mr-1 fill-current" />
                {evaluation.score}/10
              </Badge>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Nhận Xét:</h4>
                <p className="text-gray-700">{evaluation.comment}</p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Gợi Ý Cải Thiện:</h4>
                <p className="text-gray-700">{evaluation.suggestions}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}