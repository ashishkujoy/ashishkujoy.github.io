---
title: How to write an article here
description: A draft showing what Markdown can do on this site. It only appears in local development.
date: 2026-12-23
tags: [Markdown]
draft: true
---

Every article is a Markdown file in `src/content/articles`. The file name becomes the address, so `writing-guide.md` is served at `/articles/writing-guide/`.

## Add a YouTube video

Put the URL on a line of its own and it becomes a player:

https://www.youtube.com/watch?v=jNQXAC9IVRw

A URL in a sentence, or a [link with its own text](https://www.youtube.com/watch?v=jNQXAC9IVRw), stays a link.

## Add code

```go
func main() {
	fmt.Println("Hello")
}
```

## Add images

Keep an article and its images together by making a folder, `my-article/index.md`, and linking to images beside it with `![Description](./diagram.png)`.

## Publish

Remove `draft: true`, then commit and push.

| Field | Required |
| --- | --- |
| `title`, `description`, `date` | Yes |
| `tags`, `updated`, `draft` | No |
