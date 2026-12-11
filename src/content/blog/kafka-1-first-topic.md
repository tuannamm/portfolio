---
title: 'Kafka là gì? Tạo topic đầu tiên'
description: 'Khái niệm cơ bản và message đầu tiên.'
date: 2026-11-02
lang: vi
category: backend
series: kafka-from-zero
seriesOrder: 1
tags: [kafka, java]
draft: true # sample post: hidden from `npm run build`
---

Đây là **bài viết mẫu** để bạn đánh giá giao diện. Hãy sửa hoặc xoá nó trước khi đăng bài thật.

## Vì sao cần message broker?

Khi hai service gọi nhau trực tiếp, service gọi phải chờ service kia trả lời. Một [message broker](https://kafka.apache.org) đứng giữa giúp:

- Tách rời bên gửi và bên nhận.
- Chịu được lúc tải tăng đột ngột.
- Đọc lại dữ liệu cũ khi cần, bằng `offset`.

## Tạo topic đầu tiên

```bash
kafka-topics.sh --create --topic orders \
  --partitions 3 --bootstrap-server localhost:9092
```

Gửi một message bằng Java:

```java
var record = new ProducerRecord<>("orders", "order-1", "{\"total\": 120}");
producer.send(record);
```

> Message cùng `key` luôn vào cùng một partition, nên giữ được thứ tự.

### So sánh nhanh

| Khái niệm | Ý nghĩa |
|---|---|
| Topic | Nơi chứa message cùng loại |
| Partition | Phần nhỏ của topic |
| Offset | Vị trí của message |
