// Add a category or series here; posts reference it by key (the key is also the URL).
export const categories = {
  backend: { en: 'Backend', vi: 'Backend' },
  devops: { en: 'DevOps & Cloud', vi: 'DevOps & Đám mây' },
  database: { en: 'Database', vi: 'Cơ sở dữ liệu' },
  architecture: { en: 'Architecture', vi: 'Kiến trúc' },
  notes: { en: 'Career & Notes', vi: 'Nghề nghiệp & Ghi chép' },
};

export const series = {
  golang: {
    title: { en: 'Golang series', vi: 'Series Golang' },
    description: {
      en: 'Learning Go step by step, from the basics to building backend services.',
      vi: 'Học Go từng bước, từ cơ bản đến xây dựng dịch vụ backend.',
    },
  },
  'kafka-from-zero': {
    title: { en: 'Kafka from zero', vi: 'Học Kafka từ con số 0' },
    description: {
      en: 'From the first topic to consumer groups, one small step at a time.',
      vi: 'Từ topic đầu tiên đến consumer group, đi từng bước nhỏ.',
    },
  },
};

export type Category = keyof typeof categories;
export type Series = keyof typeof series;
