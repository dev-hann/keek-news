# Release notes

A release takes its notes from here. `build-shell.yml` looks for the section whose heading starts
with the tag, and a tag without one is not released. What follows the tag in the heading is the
one-line summary; the lines under the heading are the notes, written for someone who uses the app.

What is not released yet goes under `## 다음 버전`, at the top. A change to the web app reaches
every user when it is deployed, and its note waits there for the next APK. To release, rename that
heading to the tag and its one-line summary.

## v4.2.0 — 뒤로 버튼이 떠 있는 것부터 닫아요

웹 앱으로 먼저 반영된 변경이에요. 앱을 다시 열 때부터 해당돼요.

- 설정에 **웹 버전** 행이 생겼어요. **앱 버전**과 따로 가는 웹 앱의 버전을 보여줘요
- `오류 정보 복사`에 설치된 앱 버전을 적도록 고쳤어요
- 댓글의 큰 그림이 보이지 않던 것을 고쳤어요
- **이미지 차단 기능을 뺐어요.** 설정의 `차단된 이미지`와 미디어 메뉴의 `이미지 차단`이 없어지고, 전에 차단한 그림은 다시 보여요

셸만 바뀐 것이라 앱을 다시 설치해야 해요.

- 뒤로 버튼으로 앱을 나간 뒤 다시 들어오면, 댓글 목록이나 큰 그림이 떠 있을 때도 뒤로 버튼이 앱을 나가던 것을 고쳤어요. 이제 떠 있는 것부터 닫고, 아무것도 떠 있지 않을 때만 앱을 나가요

## v4.0.0 — 웹 앱으로 다시 만든 킥뉴스

- 앱을 웹 앱과 Android 셸로 다시 만들었어요. 웹 쪽에서 바뀌는 부분은 앱을 다시 설치하지 않아도 다음 실행에 반영돼요
- 이 버전부터 **웃긴대학 웃긴자료 게시판만** 보여 드려요. 오늘의유머, 개드립, 뽐뿌, 보배드림, 루리웹, 네이트판은 이 앱에서 빠졌어요
- 3.14.3에서 저장한 저장함, 설정, 차단 이미지는 이 버전으로 넘어오지 않아요. 새로 시작해 주세요
- 앱 안에서 새 버전을 알려 주는 기능이 아직 없어요. 다음 업데이트는 이 저장소의 Releases에서 직접 받아 설치해 주세요

## v4.1.0 — 설정에서 앱 업데이트

- 설정의 **버전** 행에서 새 버전을 찾아요. 설정을 열 때만 확인하고, 새 버전이 있으면 `업데이트`로 받아 설치해요
- 처음 한 번은 휴대폰이 이 앱에 설치를 허용할지 물어요. `설정 열기`에서 **이 출처 허용**을 켜고 돌아오면 이어서 설치해요
- 4.0.0에는 이 기능이 아직 없어요. 버전 행에 `GitHub에서 받기`가 보이면 그 페이지에서 이 버전을 직접 받아 설치해 주세요. 손으로 설치하는 건 이번이 마지막이에요
