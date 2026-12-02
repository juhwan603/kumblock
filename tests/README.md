# 자동 테스트

## 화면과 게임 규칙 (jsdom)

```
cd tests && npm install && npm test
```

| 파일 | 확인하는 것 |
| --- | --- |
| test8.js | 게임 틀 13종을 새 게임 마법사로 만들고 자동으로 플레이 |
| test10.js | 모든 화면이 3번 안에 닿는지, 화면마다 버튼 수 |
| test11.js | 그림판, 힌트, 세이브 포인트 |
| test12.js | 모험 플랫폼, 미로, 보스 대결 플레이 |
| test13.js | 코인, 가시, 밟기, 옆에서 부딪힘, 스프링, 깃발로 다음 레벨 |
| test14.js | 맵 편집기, 레벨 추가, AI가 맵을 바꿀 때 |
| test15.js | 점프 도우미(착지 직전 점프, 발판에서 막 떨어진 순간 점프) |
| test16.js | 슬라임이 벽돌 사이를 왔다 갔다 하는지 |

## 실제 브라우저 (Playwright)

```
pip install playwright && python -m playwright install chromium
python tests/browser/rehearse.py   # 발표 시연 5단계를 처음부터 끝까지
python tests/browser/capture.py    # 발표용 화면 캡처 → tests/browser/out
```

AI 응답은 `capture.py` 안의 시험용 답으로 대신해요. 설치된 크롬을 쓰려면 `CHROME=/경로/chrome`을 붙여요.
