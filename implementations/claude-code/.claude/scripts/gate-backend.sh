#!/bin/bash
# SubagentStop 훅: 백엔드 컴파일 게이트
# gradlew compileJava 실패 시 종료 차단

cd "$(git rev-parse --show-toplevel)/backend" 2>/dev/null || cd backend 2>/dev/null
if [ -f "./gradlew" ]; then
  ./gradlew compileJava --quiet 2>&1
  if [ $? -ne 0 ]; then
    echo "GATE FAILED: gradlew compileJava 실패. 컴파일 오류를 수정하세요." >&2
    exit 2
  fi
fi
exit 0
