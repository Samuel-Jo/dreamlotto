
// Dream Interpretation AI Logic

const LUCKY_MESSAGES = [
  "당신의 꿈은 변화와 새로운 시작을 암시합니다.",
  "재물운이 강하게 느껴지는 꿈입니다.",
  "귀인을 만나게 될 징조가 보입니다.",
  "오랫동안 바랐던 소원이 이루어질 수 있습니다.",
  "직관을 믿고 나아가면 좋은 결과가 있을 것입니다.",
  "뜻밖의 행운이 찾아올 수 있으니 준비하세요.",
  "과거의 노력이 드디어 결실을 맺을 시간입니다.",
  "불안함은 사라지고 평온이 찾아올 것입니다.",
  "금전적인 흐름이 매우 긍정적입니다.",
  "작은 행운들이 모여 큰 기쁨이 될 것입니다."
];

class DreamAnalyzer {
  constructor() {
    this.dreamInput = document.getElementById('dream-text');
    this.btnInterpret = document.getElementById('btn-interpret');
    this.btnRetry = document.getElementById('btn-retry');
    this.inputSection = document.getElementById('input-section');
    this.resultSection = document.getElementById('result-section');
    this.analysisText = document.getElementById('analysis-text');
    this.lottoDisplay = document.getElementById('lotto-display');
    this.luckyMessage = document.querySelector('.lucky-message p');

    this.init();
  }

  init() {
    this.btnInterpret.addEventListener('click', () => this.handleInterpret());
    this.btnRetry.addEventListener('click', () => this.resetApp());
  }

  handleInterpret() {
    const text = this.dreamInput.value.trim();
    if (text.length < 5) {
      alert("꿈 내용을 조금 더 자세히 적어주세요. (5자 이상)");
      return;
    }

    // UI Transition
    this.btnInterpret.disabled = true;
    this.btnInterpret.querySelector('.btn-text').textContent = "분석 중...";
    
    // Simulate AI Delay
    setTimeout(() => {
      this.showResults(text);
    }, 1500);
  }

  showResults(text) {
    this.inputSection.classList.add('hidden');
    this.resultSection.classList.remove('hidden');
    this.resultSection.style.opacity = 0;
    
    // Fade in
    requestAnimationFrame(() => {
      this.resultSection.style.transition = 'opacity 1s ease';
      this.resultSection.style.opacity = 1;
    });

    // Generate Numbers based on text hash
    const seed = this.generateSeed(text);
    const numbers = this.getLottoNumbers(seed);
    const messageIndex = seed % LUCKY_MESSAGES.length;

    this.renderBalls(numbers);
    this.luckyMessage.textContent = LUCKY_MESSAGES[messageIndex];
    this.analysisText.textContent = "분석이 완료되었습니다.";
  }

  // DJB2 Hash function for consistent results from same text
  generateSeed(str) {
    let hash = 5381;
    for (let i = 0; i < str.length; i++) {
      hash = ((hash << 5) + hash) + str.charCodeAt(i); /* hash * 33 + c */
    }
    return Math.abs(hash);
  }

  // Seeded Random Generator (Linear Congruential Generator)
  getLottoNumbers(seed) {
    const nums = new Set();
    let currentSeed = seed;

    // LCG Constants
    const a = 1664525;
    const c = 1013904223;
    const m = 4294967296;

    while (nums.size < 6) {
      currentSeed = (a * currentSeed + c) % m;
      const num = (currentSeed % 45) + 1;
      nums.add(num);
    }

    return Array.from(nums).sort((a, b) => a - b);
  }

  renderBalls(numbers) {
    this.lottoDisplay.innerHTML = '';
    numbers.forEach((num, index) => {
      const ball = document.createElement('div');
      ball.className = `ball range-${Math.ceil(num / 10)}`;
      ball.textContent = num;
      ball.style.animationDelay = `${index * 0.1}s`;
      this.lottoDisplay.appendChild(ball);
    });
  }

  resetApp() {
    this.resultSection.classList.add('hidden');
    this.inputSection.classList.remove('hidden');
    this.dreamInput.value = '';
    this.btnInterpret.disabled = false;
    this.btnInterpret.querySelector('.btn-text').textContent = "꿈 해석하기";
    this.lottoDisplay.innerHTML = '';
  }
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  new DreamAnalyzer();
});
