---
title: goqueue
description: A durable queue in Go, built to learn about disk persistence and concurrent reads and writes.
stack: [Go]
repo: https://github.com/ashishkujoy/goqueue
order: 3
code:
  path: internal/storage/segments.go
  lang: go
  line: 115
  commit: 3fcf72e9b4bfcf28c4fe7a34d2b7606e39a460dd
  source: |
    func (s *Segments) Append(data []byte) (int, error) {
    	if s.active.isFull(s.config.MaxSegmentSizeInBytes()) {
    		if err := s.rollOverSegment(); err != nil {
    			return 0, err
    		}
    	}
    	offset, err := s.active.Append(data)
    	if err != nil {
    		return 0, err
    	}
    	return s.index.Append(NewMessageEntry(s.active.id, offset))
    }
---

goqueue is a learning project about how queues store messages safely on disk.

Messages are appended to a segmented log. When the active segment reaches its maximum size it is closed and a new one takes over. Each message is stored with a length prefix, and an in-memory index maps its ID to a segment and byte offset.
