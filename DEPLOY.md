# GitHub 배포 가이드

## 🚀 배포 방법

### 자동 배포 (추천)
1. `deploy.bat` 파일을 더블클릭
2. 스크립트가 자동으로 실행됩니다

### 수동 배포
터미널에서 다음 명령어를 실행:

```bash
cd "C:\Users\netwo\OneDrive\바탕 화면\_workspace\claude\mbti-web"
git init
git add .
git commit -m "Initial commit: MBTI 성격유형 검사 웹사이트"
git remote add origin https://github.com/jiappa4/mbti-web.git
git branch -M main
git push -u origin main
```

## 📝 주의사항

1. **GitHub 저장소가 이미 존재하는 경우**
   - GitHub에서 저장소를 먼저 삭제하거나
   - 다른 저장소 이름을 사용하세요

2. **Git 인증**
   - Personal Access Token이 필요할 수 있습니다
   - Settings > Developer settings > Personal access tokens에서 생성

3. **GitHub CLI 사용 (선택사항)**
   - `gh auth login`으로 먼저 인증하면 더 쉽게 배포 가능

## 🌐 GitHub Pages 배포

저장소 푸시 후:
1. https://github.com/jiappa4/mbti-web/settings/pages 이동
2. Source를 'main' 브랜치로 설정
3. Save 클릭
4. 몇 분 후 https://jiappa4.github.io/mbti-web 에서 확인

## ✅ 배포 확인

- 저장소: https://github.com/jiappa4/mbti-web
- 웹사이트: https://jiappa4.github.io/mbti-web (Pages 활성화 후)
