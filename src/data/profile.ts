import type { Profile } from './types';

export const profile: Profile = {
  name: { en: 'Nguyen Tran Tuan Nam', vi: 'Nguyễn Trần Tuấn Nam' },
  role: { en: 'Backend Software Engineer', vi: 'Kỹ sư phần mềm Backend' },
  about: [
    {
      en: 'I am a backend engineer who designs and builds reliable, scalable services, from clean API design to distributed systems and event-driven architectures. I care about maintainable code, sound architecture and systems that stay observable in production.',
      vi: 'Tôi là kỹ sư backend chuyên thiết kế và xây dựng các dịch vụ ổn định, dễ mở rộng, từ thiết kế API sạch đến hệ thống phân tán và kiến trúc hướng sự kiện. Tôi chú trọng mã nguồn dễ bảo trì, kiến trúc vững chắc và hệ thống có khả năng quan sát tốt khi vận hành thực tế.',
    },
    {
      en: 'Beyond engineering, I enjoy collaborating across teams, from AI and backend to operations, to turn complex requirements into dependable products.',
      vi: 'Ngoài kỹ thuật, tôi thích phối hợp giữa các nhóm, từ AI, backend đến vận hành, để biến những yêu cầu phức tạp thành sản phẩm đáng tin cậy.',
    },
  ],
  location: { en: 'Ho Chi Minh City, Vietnam', vi: 'TP. Hồ Chí Minh, Việt Nam' },
  email: 'nttnnam@gmail.com',
  socials: {
    github: 'https://github.com/tuannamm',
    linkedin: 'https://www.linkedin.com/in/nguyentrantuannam',
  },
  cvUrl: '/NguyenTranTuanNam_Software_Engineer_CV.pdf',
};
