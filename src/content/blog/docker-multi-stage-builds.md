---
title: 'Smaller images with Docker multi-stage builds'
description: 'Keep build tools out of the image you ship.'
date: 2026-12-05
lang: en
category: devops
tags: [docker, ci-cd]
draft: true # sample post: hidden from `npm run build`
---

This is a **sample post** for reviewing the layout.

## Two stages

```dockerfile
FROM eclipse-temurin:21-jdk AS build
COPY . .
RUN ./gradlew bootJar

FROM eclipse-temurin:21-jre
COPY --from=build build/libs/app.jar app.jar
ENTRYPOINT ["java", "-jar", "app.jar"]
```

Only the last stage ends up in the final image.
