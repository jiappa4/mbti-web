// MBTI 질문 데이터
const questions = [
    // E vs I (외향 vs 내향)
    {
        question: "친구들과 만날 때 나는?",
        options: [
            "큰 모임에서 여러 사람과 이야기하는 게 좋다",
            "소수의 친한 친구들과 깊은 대화를 나누는 게 좋다"
        ],
        type: ["E", "I"]
    },
    {
        question: "주말에 에너지를 충전하는 방법은?",
        options: [
            "사람들을 만나고 밖에 나가서 활동한다",
            "집에서 혼자만의 시간을 가진다"
        ],
        type: ["E", "I"]
    },
    {
        question: "새로운 환경에서 나는?",
        options: [
            "먼저 다가가서 사람들과 친해진다",
            "관찰하며 천천히 적응한다"
        ],
        type: ["E", "I"]
    },
    
    // S vs N (감각 vs 직관)
    {
        question: "문제를 해결할 때 나는?",
        options: [
            "현실적이고 구체적인 방법을 찾는다",
            "창의적이고 새로운 방법을 생각한다"
        ],
        type: ["S", "N"]
    },
    {
        question: "대화할 때 나는?",
        options: [
            "구체적인 사실과 세부사항에 집중한다",
            "전체적인 의미와 가능성에 집중한다"
        ],
        type: ["S", "N"]
    },
    {
        question: "새로운 것을 배울 때?",
        options: [
            "단계별로 차근차근 따라가는 게 좋다",
            "큰 그림을 먼저 이해하는 게 좋다"
        ],
        type: ["S", "N"]
    },
    
    // T vs F (사고 vs 감정)
    {
        question: "결정을 내릴 때 나는?",
        options: [
            "논리적이고 객관적인 판단을 우선한다",
            "사람들의 감정과 관계를 우선 고려한다"
        ],
        type: ["T", "F"]
    },
    {
        question: "친구가 고민 상담을 할 때?",
        options: [
            "해결책과 조언을 제시한다",
            "공감하고 감정을 이해해준다"
        ],
        type: ["T", "F"]
    },
    {
        question: "나에게 더 중요한 것은?",
        options: [
            "정확하고 공정한 것",
            "조화롭고 따뜻한 것"
        ],
        type: ["T", "F"]
    },
    
    // J vs P (판단 vs 인식)
    {
        question: "일을 진행할 때 나는?",
        options: [
            "계획을 세우고 체계적으로 진행한다",
            "유연하게 상황에 맞춰 진행한다"
        ],
        type: ["J", "P"]
    },
    {
        question: "여행을 갈 때?",
        options: [
            "미리 일정과 계획을 세운다",
            "즉흥적으로 그때그때 결정한다"
        ],
        type: ["J", "P"]
    },
    {
        question: "마감이 있는 과제를 할 때?",
        options: [
            "미리미리 여유있게 준비한다",
            "마감에 맞춰 집중해서 한다"
        ],
        type: ["J", "P"]
    }
];

// MBTI 유형별 설명
const mbtiDescriptions = {
    "ISTJ": {
        name: "세심한 관리자",
        description: "현실적이고 책임감이 강한 당신은 체계적이고 신뢰할 수 있는 사람입니다. 전통을 중시하며 규칙과 절차를 잘 따릅니다.",
        strengths: ["책임감이 강함", "철저하고 꼼꼼함", "현실적이고 실용적", "논리적 사고"]
    },
    "ISFJ": {
        name: "용감한 수호자",
        description: "따뜻하고 헌신적인 당신은 다른 사람을 돕는 것을 좋아합니다. 세심하고 책임감이 강하며 조화로운 환경을 만듭니다.",
        strengths: ["타인을 배려함", "꼼꼼하고 세심함", "책임감이 강함", "인내심이 많음"]
    },
    "INFJ": {
        name: "선의의 옹호자",
        description: "이상주의적이고 통찰력이 뛰어난 당신은 깊이 있는 관계를 추구합니다. 창의적이며 타인의 성장을 돕는 것을 좋아합니다.",
        strengths: ["통찰력이 뛰어남", "창의적이고 독창적", "이상주의적", "헌신적"]
    },
    "INTJ": {
        name: "용의주도한 전략가",
        description: "독립적이고 전략적인 당신은 복잡한 문제를 해결하는 데 탁월합니다. 비전을 가지고 있으며 효율성을 중시합니다.",
        strengths: ["전략적 사고", "독립적", "논리적이고 합리적", "목표 지향적"]
    },
    "ISTP": {
        name: "만능 재주꾼",
        description: "실용적이고 호기심 많은 당신은 손으로 무언가를 만드는 것을 좋아합니다. 논리적이며 문제 해결에 능숙합니다.",
        strengths: ["실용적", "문제해결 능력", "유연한 사고", "침착함"]
    },
    "ISFP": {
        name: "호기심 많은 예술가",
        description: "감성적이고 예술적인 당신은 아름다움을 추구합니다. 자유로운 영혼이며 현재를 즐기는 것을 좋아합니다.",
        strengths: ["예술적 감각", "유연하고 개방적", "배려심이 깊음", "조화를 추구"]
    },
    "INFP": {
        name: "열정적인 중재자",
        description: "이상주의적이고 감성적인 당신은 자신의 가치관을 중요시합니다. 창의적이며 깊은 의미를 추구합니다.",
        strengths: ["창의적", "공감능력이 뛰어남", "이상주의적", "열린 마음"]
    },
    "INTP": {
        name: "논리적인 사색가",
        description: "논리적이고 분석적인 당신은 이론과 아이디어에 관심이 많습니다. 독립적이며 지적 호기심이 강합니다.",
        strengths: ["논리적 분석", "창의적 문제해결", "객관적", "지적 호기심"]
    },
    "ESTP": {
        name: "모험을 즐기는 사업가",
        description: "활동적이고 현실적인 당신은 순간을 즐기며 살아갑니다. 대담하고 문제를 빠르게 해결합니다.",
        strengths: ["행동력이 뛰어남", "현실적", "적응력이 좋음", "에너지가 넘침"]
    },
    "ESFP": {
        name: "자유로운 영혼의 연예인",
        description: "외향적이고 재미있는 당신은 사람들을 즐겁게 합니다. 순간을 즐기며 긍정적인 에너지를 전파합니다.",
        strengths: ["사교적", "낙천적", "융통성이 있음", "즉흥적"]
    },
    "ENFP": {
        name: "재기발랄한 활동가",
        description: "열정적이고 창의적인 당신은 새로운 가능성을 탐구합니다. 사람들과의 연결을 중요하게 생각합니다.",
        strengths: ["창의적", "열정적", "사교적", "개방적"]
    },
    "ENTP": {
        name: "뜨거운 논쟁을 즐기는 변론가",
        description: "지적이고 창의적인 당신은 토론과 논쟁을 즐깁니다. 빠른 사고와 혁신적인 아이디어로 가득합니다.",
        strengths: ["창의적 사고", "논쟁을 즐김", "지적 호기심", "적응력"]
    },
    "ESTJ": {
        name: "엄격한 관리자",
        description: "체계적이고 실용적인 당신은 조직을 효율적으로 운영합니다. 책임감이 강하고 전통을 중시합니다.",
        strengths: ["리더십", "조직력", "책임감", "실용적"]
    },
    "ESFJ": {
        name: "사교적인 외교관",
        description: "친절하고 협력적인 당신은 조화로운 환경을 만듭니다. 사람들을 돕고 배려하는 것을 좋아합니다.",
        strengths: ["사교적", "협력적", "책임감", "배려심"]
    },
    "ENFJ": {
        name: "정의로운 사회운동가",
        description: "카리스마 있고 영감을 주는 당신은 사람들을 이끌고 동기부여합니다. 타인의 성장을 돕는 것을 좋아합니다.",
        strengths: ["리더십", "공감능력", "설득력", "카리스마"]
    },
    "ENTJ": {
        name: "대담한 통솔자",
        description: "자신감 있고 전략적인 당신은 목표를 달성하는 데 뛰어납니다. 효율성과 성과를 중시합니다.",
        strengths: ["리더십", "전략적 사고", "결단력", "효율적"]
    }
};

// 현재 상태
let currentQuestion = 0;
let answers = {
    E: 0, I: 0,
    S: 0, N: 0,
    T: 0, F: 0,
    J: 0, P: 0
};

// 화면 전환
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// 검사 시작
function startTest() {
    currentQuestion = 0;
    answers = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    showScreen('question-screen');
    displayQuestion();
}

// 질문 표시
function displayQuestion() {
    const q = questions[currentQuestion];
    document.getElementById('question-text').textContent = q.question;
    document.getElementById('option-0').textContent = q.options[0];
    document.getElementById('option-1').textContent = q.options[1];
    document.getElementById('current-q').textContent = currentQuestion + 1;
    
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progress').style.width = progress + '%';
}

// 답변 선택
function selectAnswer(optionIndex) {
    const q = questions[currentQuestion];
    const selectedType = q.type[optionIndex];
    answers[selectedType]++;
    
    currentQuestion++;
    
    if (currentQuestion < questions.length) {
        displayQuestion();
    } else {
        showResult();
    }
}

// 결과 표시
function showResult() {
    const mbtiType = 
        (answers.E > answers.I ? 'E' : 'I') +
        (answers.S > answers.N ? 'S' : 'N') +
        (answers.T > answers.F ? 'T' : 'F') +
        (answers.J > answers.P ? 'J' : 'P');
    
    const result = mbtiDescriptions[mbtiType];
    
    document.getElementById('mbti-type').textContent = mbtiType;
    document.getElementById('mbti-name').textContent = result.name;
    document.getElementById('mbti-description').textContent = result.description;
    
    const strengthsList = document.getElementById('mbti-strengths');
    strengthsList.innerHTML = '';
    result.strengths.forEach(strength => {
        const li = document.createElement('li');
        li.textContent = strength;
        strengthsList.appendChild(li);
    });
    
    showScreen('result-screen');
}

// 다시 검사하기
function restartTest() {
    showScreen('start-screen');
}
