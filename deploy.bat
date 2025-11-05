@echo off
chcp 65001 > nul
echo ====================================
echo MBTI 웹사이트 GitHub 배포
echo ====================================
echo.

cd /d "C:\Users\netwo\OneDrive\바탕 화면\_workspace\claude\mbti-web"

echo [1/7] Git 저장소 초기화...
git init
if errorlevel 1 (
    echo ❌ Git 초기화 실패!
    pause
    exit /b 1
)
echo ✓ Git 초기화 완료

echo.
echo [2/7] 파일 추가...
git add .
if errorlevel 1 (
    echo ❌ 파일 추가 실패!
    pause
    exit /b 1
)
echo ✓ 파일 추가 완료

echo.
echo [3/7] 커밋...
git commit -m "Initial commit: MBTI 성격유형 검사 웹사이트"
if errorlevel 1 (
    echo ❌ 커밋 실패!
    pause
    exit /b 1
)
echo ✓ 커밋 완료

echo.
echo [4/7] GitHub CLI로 저장소 생성 시도...
gh repo create mbti-web --public --source=. --remote=origin --push
if errorlevel 1 (
    echo.
    echo GitHub CLI를 사용할 수 없습니다.
    echo 수동으로 진행합니다...
    echo.
    echo [5/7] 원격 저장소 연결...
    git remote add origin https://github.com/jiappa4/mbti-web.git
    if errorlevel 1 (
        echo ❌ 원격 저장소 연결 실패!
        echo 이미 origin이 존재하는 경우:
        echo git remote remove origin
        echo git remote add origin https://github.com/jiappa4/mbti-web.git
        pause
        exit /b 1
    )
    echo ✓ 원격 저장소 연결 완료
    
    echo.
    echo [6/7] main 브랜치 설정...
    git branch -M main
    echo ✓ main 브랜치 설정 완료
    
    echo.
    echo [7/7] GitHub에 푸시...
    git push -u origin main
    if errorlevel 1 (
        echo ❌ 푸시 실패!
        echo GitHub에서 'mbti-web' 저장소를 먼저 생성해주세요.
        echo https://github.com/new
        pause
        exit /b 1
    )
    echo ✓ 푸시 완료
) else (
    echo ✓ GitHub CLI로 저장소 생성 및 푸시 완료
)

echo.
echo ====================================
echo ✅ 배포 완료!
echo 저장소: https://github.com/jiappa4/mbti-web
echo ====================================
echo.
echo GitHub Pages로 배포하려면:
echo 1. https://github.com/jiappa4/mbti-web/settings/pages
echo 2. Source를 'main' 브랜치로 설정
echo 3. 배포 URL: https://jiappa4.github.io/mbti-web
echo.
pause
