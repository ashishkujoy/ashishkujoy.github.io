---
title: Avacado
description: A Redis server written from scratch in Go that works with redis-cli and existing Redis clients.
stack: [Go]
repo: https://github.com/ashishkujoy/avacado
order: 2
code:
  path: internal/executor/executor.go
  lang: go
  line: 46
  commit: 32cf11257b058a87640788f0fbec603bc7dff418
  source: |
    func (e *Executor) Run(ctx context.Context) {
    	for {
    		select {
    		case req := <-e.queue:
    			execCtx := command.ContextWithBlockRegistry(req.ctx, e)
    			resp := req.cmd.Execute(execCtx, e.store)
    			// After a push command, check if any blocked BLPOP/BRPOP can be served.
    			if pusher, ok := req.cmd.(interface{ PushedKey() string }); ok {
    				if key := pusher.PushedKey(); key != "" {
    					e.tryUnblockClient(key)
    				}
    			}
    			req.respCh <- resp
    		case <-ctx.Done():
    			return
    		}
    	}
    }
---

Avacado reimplements the core of a Redis server: a parser and serializer for the RESP protocol, a single-threaded command executor, and in-memory storage engines for strings, lists and hashmaps.

Because it speaks the real wire protocol, any `redis-cli` or `go-redis` client can talk to it.
