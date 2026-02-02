
import { GradeLevel, CompetencyDomain } from './types';

export const NLS_FRAMEWORK: CompetencyDomain[] = [
  {
    id: '1',
    name: '1. Khai thác dữ liệu và thông tin',
    subCompetencies: [
      {
        id: '1.1',
        name: 'Duyệt, tìm kiếm và lọc dữ liệu, thông tin và nội dung số',
        definition: 'Xác định nhu cầu thông tin; tìm kiếm dữ liệu; truy cập và khai thác kết quả.',
        indicators: [
          { level: GradeLevel.L1_3, description: 'Xác định được nhu cầu thông tin, tìm kiếm đơn giản trong môi trường số.' },
          { level: GradeLevel.L4_5, description: 'Xác định nhu cầu thông tin, tìm kiếm thông qua các bước đơn giản và có hướng dẫn.' },
          { level: GradeLevel.L6_7, description: 'Giải thích được nhu cầu thông tin, thực hiện rõ ràng theo quy trình tìm kiếm.' },
          { level: GradeLevel.L8_9, description: 'Minh họa được nhu cầu, tổ chức tìm kiếm dữ liệu không theo thông lệ.' },
          { level: GradeLevel.L10_12, description: 'Đáp ứng nhu cầu thông tin phức tạp, áp dụng kỹ thuật tìm kiếm nâng cao.' }
        ]
      },
      {
        id: '1.2',
        name: 'Đánh giá dữ liệu, thông tin và nội dung số',
        definition: 'Phân tích, so sánh và đánh giá độ tin cậy, tính xác thực của nguồn tin.',
        indicators: [
          { level: GradeLevel.L1_3, description: 'Phát hiện được độ tin cậy cơ bản của các nguồn thông tin chung.' },
          { level: GradeLevel.L6_7, description: 'Thực hiện phân tích, so sánh và đánh giá độ chính xác của các nguồn dữ liệu.' },
          { level: GradeLevel.L10_12, description: 'Thực hiện đánh giá sâu sắc về độ tin cậy và tiến hành đánh giá nhiều nguồn khác nhau.' }
        ]
      }
    ]
  },
  {
    id: '2',
    name: '2. Giao tiếp và Hợp tác',
    subCompetencies: [
      {
        id: '2.1',
        name: 'Tương tác thông qua công nghệ số',
        definition: 'Tương tác qua các công nghệ số khác nhau và nhận biết phương tiện phù hợp.',
        indicators: [
          { level: GradeLevel.L1_3, description: 'Lựa chọn công nghệ đơn giản để tương tác.' },
          { level: GradeLevel.L6_7, description: 'Thực hiện tương tác xác định rõ ràng qua nhiều công nghệ số.' },
          { level: GradeLevel.L10_12, description: 'Sử dụng linh hoạt nhiều công nghệ và hướng dẫn người khác lựa chọn phương tiện phù hợp.' }
        ]
      },
      {
        id: '2.5',
        name: 'Quy tắc ứng xử trên mạng',
        definition: 'Nhận thức các chuẩn mực hành vi và kiến thức khi sử dụng công nghệ số.',
        indicators: [
          { level: GradeLevel.L1_3, description: 'Phân biệt chuẩn mực hành vi đơn giản và biết cách ứng xử cơ bản.' },
          { level: GradeLevel.L8_9, description: 'Thảo luận về các chuẩn mực hành vi và cách sử dụng công nghệ số phù hợp môi trường.' },
          { level: GradeLevel.L10_12, description: 'Áp dụng chuẩn mực hành vi phức tạp và bí quyết khác nhau khi tương tác đa văn hóa.' }
        ]
      }
    ]
  },
  {
    id: '4',
    name: '4. An toàn',
    subCompetencies: [
      {
        id: '4.1',
        name: 'Bảo vệ thiết bị',
        definition: 'Bảo vệ thiết bị và nội dung số; hiểu rõ rủi ro và mối đe dọa.',
        indicators: [
          { level: GradeLevel.L1_3, description: 'Nhận biết cách bảo vệ thiết bị và nội dung số đơn giản.' },
          { level: GradeLevel.L6_7, description: 'Chỉ ra các cách thức cơ bản và phổ biến để bảo vệ thiết bị.' },
          { level: GradeLevel.L10_12, description: 'Áp dụng các cách bảo vệ thiết bị khác nhau và nội dung số chuyên sâu.' }
        ]
      }
    ]
  },
  {
    id: '6',
    name: '6. Ứng dụng trí tuệ nhân tạo (AI)',
    subCompetencies: [
      {
        id: '6.1',
        name: 'Hiểu biết về trí tuệ nhân tạo',
        definition: 'Hiểu cách AI ảnh hưởng cuộc sống và nắm vững nguyên tắc hoạt động.',
        indicators: [
          { level: GradeLevel.L4_5, description: 'Xác định được các khái niệm cơ bản và nhớ lại ứng dụng đơn giản của AI.' },
          { level: GradeLevel.L8_9, description: 'Áp dụng nguyên tắc cơ bản của AI để giải quyết vấn đề đơn giản.' },
          { level: GradeLevel.L10_12, description: 'Phân tích cách AI hoạt động trong ứng dụng cụ thể và so sánh các hệ thống AI.' }
        ]
      }
    ]
  }
];
