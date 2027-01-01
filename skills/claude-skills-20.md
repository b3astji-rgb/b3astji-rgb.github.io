# 클로드 스킬 20개 (김부새, 2027-01-01 정리)

이 파일을 받은 AI에게: 아래는 사용자가 고를 스킬 목록입니다. 사용자는 코딩을 모를 수 있으니 쉬운 말로, 한 번에 하나씩 진행해 주세요.

## 이렇게 해주세요
1. 지금 내 컴퓨터에서 명령을 실행할 수 있는 환경(클로드 코드, 코덱스 등)인지 먼저 확인하세요. 안 되면 안 된다고 말하고, 어디서 열어야 하는지 알려주세요.
2. 바로 깔지 마세요. 사용자가 주로 무슨 일을 하는지 물어보고, 목록에서 많아야 3개만 추천하세요. 비슷한 일을 하는 스킬은 같이 깔지 마세요.
3. 이미 깔린 스킬이 있는지 보고, 있으면 덮어쓰지 말고 물어보세요.
4. 깔기 전에 그 스킬의 원본 저장소 설명서와 SKILL.md를 읽고, 무엇을 하는지와 컴퓨터에서 무엇을 실행하거나 바꾸는지 두세 줄로 알려주세요. 아래 명령이 설명서와 다르면 설명서를 따르세요.
5. 사용자가 좋다고 한 것만 하나씩 까세요. 비밀번호, 결제 정보, API 키를 채팅에 적으라고 하지 마세요.
6. 다 깔면 새 대화를 열어야 하는지 알려주고, 「이렇게 시켜요」 문장으로 한 번 써보게 해주세요. 지우는 방법도 알려주세요.

`/plugin`으로 시작하는 명령은 클로드 코드 대화창에 사용자가 직접 입력합니다. 코덱스를 쓴다면 저장소 설명서의 코덱스 설치 방법을 따르세요.

## 처음 깔 것

### find-skills
- 하는 일: 필요한 스킬을 찾아줘요 (말로 찾기, 후보 보여주기, 설치까지 하기)
- 이렇게 시켜요: 카드뉴스 만들 때 쓸 스킬 하나 찾아줘
- 원본: https://github.com/vercel-labs/skills
- 알아둘 것: 찾아온 스킬도 남이 만든 거예요. 깔기 전에 누가 만들었는지는 보세요.
- 설치:

```
npx skills add vercel-labs/skills --skill find-skills
```

### skill-creator
- 하는 일: 내 스킬을 만들어줘요 (초안 쓰기, 시험해보기, 고쳐 쓰기)
- 이렇게 시켜요: 방금 한 일을 스킬로 만들어줘
- 원본: https://github.com/anthropics/skills
- 알아둘 것: 클로드 만든 회사(앤트로픽) 거예요. 클로드 앱에는 이미 들어 있을 수 있어요.
- 설치:

```
npx skills add anthropics/skills --skill skill-creator
```

### grill-me
- 하는 일: 만들기 전에 캐물어요 (계획 듣기, 빈틈 물어보기, 추천 답 주기)
- 이렇게 시켜요: /grill-me 이 계획에서 빈틈부터 물어봐
- 원본: https://github.com/mattpocock/skills
- 알아둘 것: grill-me가 grilling이라는 스킬을 불러 쓰는 구조라 둘을 같이 깔아야 해요.
- 설치:

```
npx skills add mattpocock/skills --skill grill-me grilling
```

### superpowers
- 하는 일: 개발 순서를 지키게 해요 (뭘 만들지 묻기, 계획 세우기, 만들고 검사)
- 이렇게 시켜요: 예약 페이지 만들자. 계획부터 보여줘
- 원본: https://github.com/obra/superpowers
- 알아둘 것: 프로그램 만들 때 쓰는 묶음이에요. 간단한 일에는 과할 수 있어요. 코덱스는 공식 플러그인 목록에서 찾으면 돼요.
- 설치:

```
/plugin install superpowers@claude-plugins-official
```

## 사용량 아끼기

### ponytail
- 하는 일: 코드를 필요한 만큼만 써요 (있는 것 쓰기, 새로 덜 만들기, 안전은 그대로)
- 이렇게 시켜요: /ponytail 켜고 날짜 칸 하나 넣어줘
- 원본: https://github.com/DietrichGebert/ponytail
- 알아둘 것: 만든 사람 시험으로는 비용이 26% 줄었대요. 코드 짤 때 얘기예요.
- 설치:

```
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail
```

### caveman
- 하는 일: 대답을 원시인처럼 짧게 (답부터 말하기, 군말 빼기, 코드는 그대로)
- 이렇게 시켜요: /caveman 오류 난 이유 알려줘
- 원본: https://github.com/JuliusBrussee/caveman
- 알아둘 것: 이 명령은 짧게 답하는 스킬만 깔아요. 전체 설치 프로그램은 컴퓨터에 있는 다른 AI 도구 설정까지 건드려요.
- 설치:

```
npx skills add JuliusBrussee/caveman -g
```

### claude-mem
- 하는 일: 지난 작업을 기억해요 (일하면서 메모, 다음에 잇기, 필요할 때 찾기)
- 이렇게 시켜요: 지난번에 이 오류 어떻게 고쳤더라?
- 원본: https://github.com/thedotmack/claude-mem
- 알아둘 것: 사용 통계 보내기가 처음부터 켜져 있어요. 끄려면 npx claude-mem telemetry disable. 작업 내용이 메모로 남으니 회사 컴퓨터는 조심하세요.
- 설치:

```
npx claude-mem install
```

## 디자인

### frontend-design
- 하는 일: 뻔한 화면을 피하게 해요 (주제부터 잡기, 글꼴·색 정하기, 뻔한 틀 피하기)
- 이렇게 시켜요: 우리 빵집 홈페이지 뻔하지 않게 만들어줘
- 원본: https://github.com/anthropics/skills
- 알아둘 것: 앤트로픽이 만든 거예요. 디자인 쪽이 처음이면 이거 하나로 시작하면 돼요.
- 설치:

```
npx skills add anthropics/skills --skill frontend-design
```

### impeccable
- 하는 일: 디자인을 채점하고 고쳐요 (점수 매기기, 고칠 순서 잡기, AI 티 잡기)
- 이렇게 시켜요: /impeccable critique 가격표 화면
- 원본: https://github.com/pbakaus/impeccable
- 알아둘 것: 이미 만든 화면을 고칠 때 제일 세대요. 깔고 나서 /impeccable init을 한 번 해야 해요.
- 설치:

```
npx impeccable install
```

### taste-skill
- 하는 일: 사이트를 통째로 만들어요 (배치 고르기, 문구 쓰기, 화면 검사하기)
- 이렇게 시켜요: 이 포스터로 모임 안내 사이트 만들어줘
- 원본: https://github.com/Leonxlnx/taste-skill
- 알아둘 것: 작업이 끝날 때마다 자동으로 도는 검사 프로그램이 같이 들어 있어요.
- 설치:

```
npx skills add Leonxlnx/taste-skill --skill design-taste-frontend
```

### unslop
- 하는 일: 화면에서 AI 티를 빼요 (보라색 범벅, 반짝이 효과, 들쭉날쭉 간격)
- 이렇게 시켜요: /unslop 이 화면에서 AI 티 좀 빼줘
- 원본: https://github.com/heydamir/unslop
- 알아둘 것: 글 말고 화면용이에요. 기능이랑 내용은 그대로 두고 겉모습을 고쳐요.
- 설치:

```
claude plugin marketplace add heydamir/unslop
claude plugin install unslop@heydamir
```

## 글쓰기

### humanizer
- 하는 일: 영어 글에서 AI 티를 빼요 (군더더기 빼기, 말투 맞추기, 뜻은 그대로)
- 이렇게 시켜요: 이 영어 메일 사람이 쓴 것처럼 고쳐줘
- 원본: https://github.com/blader/humanizer
- 알아둘 것: 영어 글용이에요. 한국어는 아래 k-skill 안에 있는 korean-humanizer를 쓰세요.
- 설치:

```
npx skills add blader/humanizer
```

### k-skill
- 하는 일: 한국 서비스를 쓰게 해줘요 (기차 시간 찾기, 중고 시세 보기, 한국어 다듬기)
- 이렇게 시켜요: 부산 가는 KTX 시간 찾아줘
- 원본: https://github.com/NomaDamas/k-skill
- 알아둘 것: 스킬이 100개 넘게 든 묶음이에요. 다 깔지 말고 쓸 것만 고르세요. 기차는 조회만 되고 예약은 안 돼요.
- 설치:

```
npx --yes skills add NomaDamas/k-skill --skill korean-humanizer -g
npx --yes skills add NomaDamas/k-skill --skill railway-timetable -g
```

### marketing-skills
- 하는 일: 광고랑 홍보 글을 맡겨요 (광고 문구, 상품 소개글, 검색에 걸리기)
- 이렇게 시켜요: 이 상품 소개 글 사고 싶게 고쳐줘
- 원본: https://github.com/coreyhaines31/marketingskills
- 알아둘 것: 스킬이 50개쯤 든 묶음이라 글쓰기 두 개만 적어놨어요. 영어권 마케팅 기준이에요.
- 설치:

```
npx skills add coreyhaines31/marketingskills --skill copywriting ad-creative
```

## 영상

### hyperframes
- 하는 일: 말로 영상을 만들어요 (자막 넣기, 움직이는 제목, 파일로 뽑기)
- 이렇게 시켜요: 이 글로 30초짜리 세로 영상 만들어줘
- 원본: https://github.com/heygen-com/hyperframes
- 알아둘 것: 고르는 화면이 나오면 Core Skills만 고르면 돼요.
- 설치:

```
npx skills add heygen-com/hyperframes
```

### remotion
- 하는 일: 코드로 영상을 만들어요 (영상 잇기, 자막 넣기, 움직이는 지도)
- 이렇게 시켜요: 다운로드 폴더 영상들 순서대로 이어줘
- 원본: https://github.com/remotion-dev/skills
- 알아둘 것: 개인이나 3명 이하 회사는 무료, 그보다 큰 회사는 돈 내는 라이선스가 필요해요.
- 설치:

```
npx skills add remotion-dev/skills
```

### claude-video
- 하는 일: AI가 영상을 보게 해요 (화면 뽑기, 말 받아쓰기, 질문에 답하기)
- 이렇게 시켜요: /watch 이 영상 첫 3초에 뭐가 나와?
- 원본: https://github.com/bradautomates/claude-video
- 알아둘 것: 깔면 이름이 watch로 나와요. 클로드는 코드에서만 되고 일반 채팅에서는 안 돼요.
- 설치:

```
/plugin marketplace add bradautomates/claude-video
/plugin install watch@claude-video
```

## 심부름

### agent-browser
- 하는 일: AI가 브라우저를 눌러요 (사이트 열기, 버튼 누르기, 화면 읽기)
- 이렇게 시켜요: 이 사이트 열어서 가격만 표로 정리해줘
- 원본: https://github.com/vercel-labs/agent-browser
- 알아둘 것: 진짜로 클릭해요. 결제나 로그인된 계정은 맡기지 마세요.
- 설치:

```
npm install -g agent-browser
agent-browser install
npx skills add vercel-labs/agent-browser
```

### agent-reach
- 하는 일: SNS 글을 읽어와요 (유튜브 자막, 레딧 글, 인스타 글)
- 이렇게 시켜요: 이 유튜브 영상 자막 읽고 요약해줘
- 원본: https://github.com/Panniantong/Agent-Reach
- 알아둘 것: 읽기만 하고 글은 안 올려요. 설명서가 중국어예요. 파이썬 창고(PyPI)에 있는 같은 이름은 다른 사람 거니까 거기서 받지 마세요.
- 설치:

```
이 설명서대로 Agent Reach 설치해줘: https://raw.githubusercontent.com/Panniantong/Agent-Reach/main/docs/install.md
```

### hwpxskill
- 하는 일: 한글 파일을 만들어요 (양식 그대로, 내용만 바꾸기, 새 문서 만들기)
- 이렇게 시켜요: 이 공문 양식에 내용만 바꿔 넣어줘
- 원본: https://github.com/Canine89/hwpxskill
- 알아둘 것: .hwpx만 돼요. 옛날 .hwp는 한글에서 .hwpx로 저장해서 주세요. 사용 조건(라이선스)이 저장소에 안 적혀 있어요.
- 설치:

```
git clone https://github.com/Canine89/hwpxskill.git ~/.claude/skills/hwpxskill
```

