# 모이소 작가 협업 제안 랜딩페이지

제주 대표 핸드메이드 소품샵 **모이소**의 작가 협업 제안을 위한 원페이지 랜딩페이지입니다.

---

## 📋 목차

1. [프로젝트 소개](#프로젝트-소개)
2. [사용 방법 (처음 사용자용)](#사용-방법-처음-사용자용)
3. [파일 구조](#파일-구조)
4. [주요 기능](#주요-기능)
5. [커스터마이징 방법](#커스터마이징-방법)
6. [배포 방법](#배포-방법)
7. [문제 해결](#문제-해결)

---

## 🎯 프로젝트 소개

이 랜딩페이지는 모이소와 협업하고자 하는 작가님들에게 다음 정보를 제공합니다:
- 모이소 소개 및 실적
- 협업 철학
- 협업 혜택
- 협업 형태 (삽입샵, 클래스운영)
- 지원 내용
- 연락처 정보

---

## 🚀 사용 방법 (처음 사용자용)

### 1단계: 파일 확인

현재 폴더에 다음 파일들이 있는지 확인하세요:

```
작가제안서_랜딩페이지/
├── index.html          (메인 HTML 파일)
├── css/
│   ├── style.css       (스타일)
│   ├── responsive.css  (반응형)
│   └── animations.css  (애니메이션)
├── js/
│   └── main.js         (JavaScript)
├── images/             (이미지 폴더)
└── README.md           (이 파일)
```

### 2단계: 브라우저로 열기

**방법 1: 더블클릭**
- `index.html` 파일을 더블클릭하면 기본 브라우저로 열립니다

**방법 2: 브라우저로 드래그**
- `index.html` 파일을 크롬, 엣지, 파이어폭스 등 브라우저 창으로 드래그합니다

**방법 3: Python으로 로컬 서버 실행 (권장)**

Python이 설치되어 있다면:

1. **명령 프롬프트(CMD) 열기**
   - 윈도우 검색에서 "cmd" 입력
   - 또는 폴더 주소창에 "cmd" 입력 후 엔터

2. **현재 폴더로 이동**
   ```bash
   cd C:\Users\user\OneDrive\문서\Desktop\작가제안서_랜딩페이지
   ```

3. **Python 서버 실행**
   ```bash
   python -m http.server 8000
   ```

4. **브라우저에서 확인**
   - 브라우저 주소창에 입력: `http://localhost:8000`

5. **서버 종료**
   - CMD 창에서 `Ctrl + C` 누르기

---

## 📁 파일 구조

```
작가제안서_랜딩페이지/
│
├── index.html              # 메인 HTML 파일 (전체 구조)
│
├── css/
│   ├── style.css           # 메인 스타일 (색상, 레이아웃)
│   ├── responsive.css      # 반응형 디자인 (모바일 대응)
│   └── animations.css      # 애니메이션 효과
│
├── js/
│   └── main.js             # JavaScript 인터랙션
│
├── images/
│   ├── icons/              # 아이콘 폴더
│   ├── characters/         # 캐릭터 일러스트
│   ├── accommodation/      # 숙소 이미지
│   └── README.md           # 이미지 가이드
│
├── README.md               # 사용 설명서 (이 파일)
└── 모이소_랜딩페이지_요구사항.txt  # 원본 요구사항
```

---

## ✨ 주요 기능

### 1. 고정 네비게이션 헤더
- 스크롤해도 상단에 고정
- 스크롤 시 배경색 변경
- 현재 섹션 하이라이트
- 모바일 햄버거 메뉴

### 2. 히어로 섹션
- 풀스크린 배경
- 애니메이션 효과
- CTA 버튼
- 스크롤 인디케이터

### 3. 통계 카운터 애니메이션
- 섹션 진입 시 숫자 카운트업
- 15억, 200명 등 실적 숫자 애니메이션

### 4. 스크롤 애니메이션
- 페이드인 효과
- 카드 등장 애니메이션
- 부드러운 스크롤 이동

### 5. 반응형 디자인
- 데스크톱 (1200px+)
- 태블릿 (768px - 1199px)
- 모바일 (767px 이하)

### 6. 연락 기능
- 전화 버튼: 클릭 시 전화 앱 실행
- 이메일 버튼: 클릭 시 메일 앱 실행

---

## 🎨 커스터마이징 방법

### 1. 색상 변경

`css/style.css` 파일 상단의 `:root` 섹션에서 색상을 변경할 수 있습니다:

```css
:root {
    --primary-yellow: #FFB800;    /* 노란색 (CTA 버튼) */
    --secondary-blue: #4A90E2;    /* 파란색 (링크) */
    --light-green: #E8F5E9;       /* 연두색 (배경) */
    --light-blue: #E3F2FD;        /* 하늘색 (배경) */
    --dark-gray: #333333;         /* 텍스트 색상 */
}
```

### 2. 텍스트 수정

`index.html` 파일을 메모장이나 텍스트 에디터로 열어서 원하는 텍스트를 수정하세요.

예시:
```html
<h1 class="hero-title">
    제주 대표 소품샵 <strong>모이소</strong>와<br>
    함께하실 작가님들을 찾습니다.
</h1>
```

### 3. 연락처 정보 변경

`index.html` 파일에서 Contact Section을 찾아 수정:

```html
<!-- 전화번호 변경 -->
<a href="tel:064-745-6454">064-745-6454</a>

<!-- 이메일 변경 -->
<a href="mailto:jejumoiso@naver.com">jejumoiso@naver.com</a>
```

### 4. 이미지 추가

실제 이미지를 추가하려면:

1. **이미지 파일을 `images/` 폴더에 복사**
   - 예: `hero-bg.jpg`, `store-interior.jpg`

2. **CSS 파일 수정** (`css/style.css`)

히어로 배경 이미지:
```css
.hero-background {
    background-image: url('../images/hero-bg.jpg');
    background-size: cover;
    background-position: center;
}
```

철학 섹션 배경:
```css
.philosophy-background {
    background-image: url('../images/store-interior.jpg');
    background-size: cover;
    background-position: center;
}
```

### 5. 로고 이미지 사용

현재는 CSS로 도형을 그려서 로고를 만들었습니다.
실제 로고 이미지를 사용하려면:

```html
<!-- index.html에서 logo-symbol 부분을 이미지로 교체 -->
<div class="nav-logo">
    <a href="#hero">
        <img src="images/logo.png" alt="모이소 로고" width="40">
        <span class="logo-text">모이소</span>
    </a>
</div>
```

---

## 🌐 배포 방법

### 방법 1: Netlify (무료, 추천)

1. **GitHub 계정 만들기** (github.com)

2. **GitHub에 코드 업로드**
   - GitHub Desktop 사용
   - 또는 웹에서 직접 업로드

3. **Netlify 가입** (netlify.com)
   - GitHub 계정으로 로그인

4. **사이트 배포**
   - "New site from Git" 클릭
   - GitHub 저장소 선택
   - "Deploy site" 클릭

5. **도메인 설정**
   - 무료 도메인: `yoursite.netlify.app`
   - 커스텀 도메인: 설정에서 추가 가능

### 방법 2: Vercel (무료)

1. **Vercel 가입** (vercel.com)
2. **프로젝트 업로드**
3. **자동 배포**

### 방법 3: GitHub Pages (무료)

1. **GitHub에 코드 업로드**
2. **Settings > Pages**
3. **Source 선택 후 저장**
4. **URL**: `https://username.github.io/repository-name`

### 방법 4: 기존 서버에 업로드

FTP 프로그램 (FileZilla 등) 사용:
1. 모든 파일을 서버에 업로드
2. `public_html/` 또는 `www/` 폴더에 업로드
3. 브라우저로 확인

---

## 🛠 문제 해결

### 문제 1: 페이지가 제대로 안 보여요

**해결 방법:**
- 모든 파일이 올바른 폴더에 있는지 확인
- CSS, JS 파일 경로 확인
- 브라우저 캐시 삭제 (Ctrl + Shift + Del)
- 다른 브라우저로 시도

### 문제 2: 모바일에서 레이아웃이 깨져요

**해결 방법:**
- `responsive.css` 파일이 제대로 로드되는지 확인
- 브라우저 개발자 도구 (F12) > 모바일 뷰 확인

### 문제 3: 애니메이션이 작동하지 않아요

**해결 방법:**
- `animations.css` 파일 확인
- `main.js` 파일이 로드되는지 확인
- 브라우저 콘솔 (F12) 에러 확인

### 문제 4: Python 서버 실행이 안 돼요

**해결 방법:**

Python 버전 확인:
```bash
python --version
```

Python 3인 경우:
```bash
python -m http.server 8000
```

Python 2인 경우:
```bash
python -m SimpleHTTPServer 8000
```

포트 변경:
```bash
python -m http.server 3000
```

### 문제 5: 한글이 깨져요

**해결 방법:**
- 파일을 UTF-8 인코딩으로 저장
- 메모장 대신 VS Code, Notepad++ 사용
- HTML 파일 상단 `<meta charset="UTF-8">` 확인

---

## 📱 테스트 방법

### 데스크톱 테스트
1. Chrome, Edge, Firefox에서 열기
2. 브라우저 창 크기 조절하여 반응형 확인

### 모바일 테스트
1. **브라우저 개발자 도구 사용**
   - F12 누르기
   - 모바일 아이콘 클릭
   - 다양한 기기 선택하여 테스트

2. **실제 모바일 기기 테스트**
   - Python 서버 실행
   - 같은 WiFi 연결
   - 휴대폰 브라우저에서 접속:
     `http://[컴퓨터IP주소]:8000`

---

## 🔧 추천 도구

### 코드 에디터
- **Visual Studio Code** (무료, 추천)
- Sublime Text
- Notepad++

### 이미지 편집
- **Canva** (온라인, 무료)
- Photoshop
- GIMP (무료)

### 이미지 압축
- **TinyPNG.com** (온라인, 무료)
- ImageOptim (Mac)
- Squoosh (온라인, 무료)

### 브라우저 테스트
- Chrome DevTools (F12)
- Firefox Developer Tools
- BrowserStack (유료)

---

## 📞 연락처

프로젝트 관련 문의:
- 이메일: jejumoiso@naver.com
- 전화: 064-745-6454
- 웹사이트: www.jejumoiso.com

---

## 📝 라이센스

© 2025 MOISO. All rights reserved.

---

## 🎉 완성!

이제 모이소 작가 협업 제안 랜딩페이지가 완성되었습니다!

### 다음 단계:
1. ✅ 브라우저에서 확인
2. ✅ 실제 이미지로 교체
3. ✅ 내용 커스터마이징
4. ✅ 모바일 테스트
5. ✅ 배포

**궁금한 점이 있으시면 언제든 문의해주세요!**
