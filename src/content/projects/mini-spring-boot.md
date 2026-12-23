---
title: Mini Spring Boot
description: A small Spring Boot built from scratch in Java, and taught step by step in a video series.
stack: [Java]
repo: https://github.com/ashishkujoy/learning_springboot
order: 1
code:
  path: core/src/main/java/org/learning/di/ApplicationContext.java
  lang: java
  line: 92
  commit: d8ef17038438138ca1e330d28ccdb2bb0c785fcf
  source: |
    Constructor<?> constructor = clz.getConstructors()[0];
    Parameter[] parameters = constructor.getParameters();

    Object[] args = new Object[parameters.length];

    for (int i = 0; i < parameters.length; i++) {
        Parameter parameter = parameters[i];
        if (parameter.isAnnotationPresent(Property.class)) {
            String value = applicationProperties.get(parameter.getAnnotation(Property.class).value());
            args[i] = value;
            continue;
        }
        args[i] = get(parameter.getType(), classes, applicationProperties);
    }
---

This is a small version of Spring Boot, written to show how the real one works. It uses reflection to build an application context, then adds the features people know from Spring:

- Dependency injection, with cached beans
- Component scanning through a `@Component` annotation
- Injecting implementations of an interface, with primary beans
- Configuration from a properties file
- Auto-configuration and a web server

I built it on camera. Watch the whole series on the [Spring Boot Internals](/videos/spring-boot-internals/) page.
