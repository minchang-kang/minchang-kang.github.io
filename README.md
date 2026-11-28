# 포트폴리오 사이트

Astro로 만든 정적 포트폴리오 사이트. GitHub Pages에 자동 배포된다.

## 로컬 실행

Node.js 22.23.4 이상이 필요하다 (Astro 7.4.11 요구사항).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ 에 결과물 생성
```

## 내용 수정 위치

| 바꾸고 싶은 것 | 파일 |
|---|---|
| 이름, 소개, 링크, 프로필 사진 | `src/data/site.ts` |
| 프로젝트 | `src/content/projects/*.md` (파일 하나 = 프로젝트 하나) |
| 논문 | `src/content/publications/*.md` |
| 영상, 이미지, CV | `public/` (예: `public/media/xxx.mp4`, `public/cv.pdf`) |
| 색상, 폰트 | `src/styles/global.css` |
| 필드 정의 | `src/content.config.ts` |

## 프로젝트 추가

`templates/`에 예시 파일이 있다. 이 폴더는 사이트에 포함되지 않으므로, 복사해서 `src/content/projects/` 또는 `src/content/publications/`에 넣고 수정한다.

`src/content/projects/`에 마크다운 파일을 추가한다. 파일 이름이 상세 페이지 주소가 된다 (`go2-sim2real.md` → `/projects/go2-sim2real/`).

```yaml
---
title: 프로젝트 이름
summary: 카드에 보일 한두 문장
period:
  start: '2025.03'
  end: '2025.12'      # 생략하면 "진행 중"
role: 맡은 역할
tags: [강화학습, Sim2Real]
media:
  type: video          # video 또는 image
  src: /media/xxx.mp4
  poster: /media/xxx.jpg
  alt: 영상 설명
links:
  - label: 코드
    url: https://github.com/...
featured: false        # true면 강조 배경
order: 1               # 작을수록 위
hasDetail: false       # true면 상세 페이지 생성, 본문이 상세 내용
draft: false           # true면 사이트에서 숨김
---

(hasDetail이 true일 때 상세 페이지 본문)
```

필드를 빠뜨리거나 형식이 틀리면 빌드가 실패하면서 어떤 필드가 문제인지 알려준다.

## 영상 준비

GIF 대신 짧은 mp4를 쓴다. 자동재생, 무음, 반복으로 재생된다. ffmpeg 예시:

```bash
# 가로 720px, 소리 제거, 웹 재생용 최적화
ffmpeg -i input.mp4 -vf "scale=720:-2" -an -c:v libx264 -crf 28 -preset slow -movflags +faststart output.mp4
# 포스터 이미지 (첫 프레임)
ffmpeg -i output.mp4 -frames:v 1 output.jpg
```

## 배포

1. GitHub에 `USERNAME.github.io` 이름으로 레포를 만들고 push
2. 레포 Settings → Pages → Source를 **GitHub Actions**로 설정
3. `astro.config.mjs`의 `site`와 `src/data/site.ts`의 `USERNAME`, 이메일을 실제 값으로 변경

이후 `main` 브랜치에 push할 때마다 `.github/workflows/deploy.yml`이 자동으로 배포한다.
