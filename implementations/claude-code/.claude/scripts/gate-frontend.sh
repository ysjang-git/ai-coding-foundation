#!/bin/bash
# SubagentStop 훅: 프론트엔드 타입체크 게이트
# tsc --noEmit 실패 시 종료 차단

cd "$(git rev-parse --show-toplevel)/frontend" 2>/dev/null || cd frontend 2>/dev/null
npx tsc --noEmit 2>&1
if [ $? -ne 0 ]; then
  echo "GATE FAILED: tsc --noEmit 실패. 타입 오류를 수정하세요." >&2
  exit 2
fi
exit 0
