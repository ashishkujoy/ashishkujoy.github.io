---
title: Spring Boot Internals
description: A six-part series on how Spring Boot works, in which we build our own mini Spring Boot along the way.
date: 2025-05-28
youtube: https://www.youtube.com/watch?v=QHeplBXEhaw&list=PLQ-Vr-vc3uQA0lD9u44cTNYXR26pHOCxl
tags: [Spring Boot, Java]
---

Spring Boot does a lot behind a few annotations. In this series we find out what by writing a small version of it ourselves, starting from plain Java reflection.

The code is on [GitHub](https://github.com/ashishkujoy/learning_springboot), and there is a short overview on the [project page](/projects/mini-spring-boot/).

## Sessions

1. [Reflection intro](https://www.youtube.com/watch?v=QHeplBXEhaw) (35 min). What reflection is and how to use it.
2. [A basic application context](https://www.youtube.com/watch?v=hpv42wz1P5k) (28 min). We start on dependency injection with an `ApplicationContext` that creates class instances on demand.
3. [The `@Component` annotation](https://www.youtube.com/watch?v=PlvluFpol4s) (40 min). We cache beans, and create them only for classes marked as components.
4. [Injecting interface implementations](https://www.youtube.com/watch?v=UT5CHZK3cPg) (43 min). We inject the right implementation of an interface, with support for primary beans.
5. [Properties support](https://www.youtube.com/watch?v=XNEyGzlODuw) (18 min). We configure the application from `app.properties`.
6. [Web server support](https://www.youtube.com/watch?v=fG7vTYXcR94) (43 min). We add auto-configuration and a web server.
