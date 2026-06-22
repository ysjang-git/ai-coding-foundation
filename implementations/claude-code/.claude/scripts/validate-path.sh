#!/bin/bash
# PreToolUse 훅: 에이전트별 쓰기 경로 격리
# 사용법: validate-path.sh <허용경로1> <허용경로2> ...
# stdin으로 JSON 수신 → tool_input.file_path 추출 → 허용 경로 검증

INPUT=$(cat)
FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // empty' 2>/dev/null)

if [ -z "$FILE_PATH" ]; then
  exit 0  # file_path 없으면 통과
fi

for ALLOWED in "$@"; do
  if [[ "$FILE_PATH" == *"$ALLOWED"* ]]; then
    exit 0  # 허용 경로 매칭 → 통과
  fi
done

echo "BLOCKED: $FILE_PATH 는 허용된 경로가 아닙니다. 허용: $*" >&2
exit 2  # 차단
