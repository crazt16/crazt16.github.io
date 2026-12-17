# crazt16.github.io

crazt의 개발자 웹사이트입니다. GitHub Pages로 https://crazt16.github.io 에 공개됩니다.

## 주소

| 페이지 | 주소 | 어디에 쓰나 |
| --- | --- | --- |
| 메인 | https://crazt16.github.io/ | Play Console 개발자 웹사이트, App Store 마케팅 URL |
| 꼬리잡냥 | https://crazt16.github.io/kkorijapnyang/ | App Store 지원 URL |
| 꼬리잡냥 개인정보처리방침 | https://crazt16.github.io/kkorijapnyang/privacy.html | 두 스토어의 개인정보처리방침 칸, 앱 안 링크 |
| 꼬리잡냥 백업 삭제 | https://crazt16.github.io/kkorijapnyang/delete.html | Play Console 데이터 보안의 계정 삭제 URL |
| HET | https://crazt16.github.io/het/ | HET 소개(기존 방법과 다른 점, 벤치마크, 받기) |
| app-ads.txt | https://crazt16.github.io/app-ads.txt | AdMob 앱 인증 |

앱 안에서 방침을 열 때 `privacy.html?lang=ko` 또는 `?lang=en`을 붙이면 그 언어로 열립니다.

## 고칠 곳

- 이메일(현재 `ilrh16@gmail.com`)을 바꿀 때는 HTML 파일 세 개를 모두 고치기.
  저장소 페이지에서 `.` 키를 누르면 브라우저 편집기(github.dev)가 열리고, Ctrl+Shift+H로 모든 파일을 한 번에 바꿀 수 있어요.
- app-ads.txt: AdMob 게시자 ID `pub-1987947869564960` 넣어 둠(2026-12-17). AdMob이 이 파일을 찾으려면 Play 스토어 등록정보의 연락처 웹사이트에 `https://crazt16.github.io`를 넣어야 함.
- 개인정보처리방침: 온라인 랭킹 서버, 분석 도구(Firebase 등), 결제를 넣으면 내용과 시행일을 같이 고치기. 바꿀 때는 시행 7일 전에 올리기(방침 11번).
- 백업 서버 주소(`https://tailtag-api.ilrh16.workers.dev`, Cloudflare Workers + D1)가 바뀌면 `kkorijapnyang/delete.js`의 `API`와 `delete.html`의 `connect-src`를 같이 고치기.

## 파일

- `index.html` 메인
- `kkorijapnyang/index.html` 게임 페이지(지원)
- `kkorijapnyang/privacy.html` 개인정보처리방침(한국어·영어)
- `kkorijapnyang/delete.html`, `delete.js` 백업 코드로 클라우드 백업을 지우는 페이지
- `het/index.html` HET 소개 페이지(한국어·영어)
- `app-ads.txt` AdMob 인증 파일
- `404.html` 없는 주소로 왔을 때
- `assets/` 스타일, 언어 전환 스크립트, 픽셀 고양이, 글꼴(갈무리, SIL OFL 1.1)
- `.nojekyll` GitHub Pages가 파일을 그대로 내보내게 하는 빈 파일
