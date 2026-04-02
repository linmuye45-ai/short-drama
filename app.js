const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');
const quickButtons = document.querySelectorAll('[data-tab-target]');

function setActiveTab(tabId) {
  tabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.tab === tabId));
  panels.forEach((panel) => panel.classList.toggle('active', panel.id === tabId));
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => setActiveTab(tab.dataset.tab));
});

quickButtons.forEach((button) => {
  button.addEventListener('click', () => setActiveTab(button.dataset.tabTarget));
});

const inputs = ['pain', 'twist', 'emotion', 'paywall'].map((id) => document.getElementById(id));
const scoreElement = document.getElementById('hook-score');
const adviceElement = document.getElementById('hook-advice');

function updateHookScore() {
  const [pain, twist, emotion, paywall] = inputs.map((input) => Number(input.value));
  const score = Math.round((pain * 0.28 + twist * 0.32 + emotion * 0.2 + paywall * 0.2) * 10);

  scoreElement.textContent = `${score}/100`;

  if (score >= 80) {
    adviceElement.textContent = '建议：可以直接进入小流量 AB 测试，重点观察付费卡点转化。';
  } else if (score >= 65) {
    adviceElement.textContent = '建议：爆点可用，建议增强“压迫-反转”的对比并拉高结尾悬念。';
  } else {
    adviceElement.textContent = '建议：当前爽点不足，优先提升冲突强度和角色情绪密度。';
  }
}

inputs.forEach((input) => input.addEventListener('input', updateHookScore));
updateHookScore();

const abVotes = { A: 0, B: 0 };
const abResult = document.getElementById('ab-result');

document.getElementById('vote-a').addEventListener('click', () => {
  abVotes.A += Math.floor(Math.random() * 300) + 120;
  refreshAB();
});

document.getElementById('vote-b').addEventListener('click', () => {
  abVotes.B += Math.floor(Math.random() * 300) + 120;
  refreshAB();
});

function refreshAB() {
  const total = abVotes.A + abVotes.B;
  if (!total) {
    abResult.textContent = '尚未投放实验数据';
    return;
  }

  const aRate = ((abVotes.A / total) * 100).toFixed(1);
  const bRate = ((abVotes.B / total) * 100).toFixed(1);
  const winner = abVotes.A >= abVotes.B ? 'A（当场打脸）' : 'B（隐忍布局）';
  abResult.textContent = `实验样本 ${total}，A: ${aRate}% / B: ${bRate}%，当前优胜桥段：${winner}`;
}

const choiceResult = document.getElementById('choice-result');
const choiceText = {
  counter: '你选择“立刻反击”：系统会提高“高位打脸”标签权重，并推送强爽快感分支。',
  bait: '你选择“隐忍设局”：系统会提高“悬念反转”标签权重，并加强后续追更钩子。',
  leave: '你选择“离场等待”：系统会提高“压抑复仇”标签权重，增强情绪蓄力线。'
};

document.querySelectorAll('.choice').forEach((button) => {
  button.addEventListener('click', () => {
    const value = button.dataset.choice;
    choiceResult.textContent = choiceText[value];
    tweakMetrics();
  });
});

const moodResult = document.getElementById('mood-result');

document.querySelectorAll('.mood').forEach((button) => {
  button.addEventListener('click', () => {
    const mood = button.dataset.mood;
    moodResult.textContent = `已记录情绪标签：${mood}。该反馈将进入桥段级训练样本。`;
    tweakMetrics();
  });
});

const metrics = {
  retention: 78,
  conversion: 12.4,
  interaction: 34
};

const tags = [
  { name: '身份羞辱', value: 74 },
  { name: '高位打脸', value: 81 },
  { name: '隐忍反杀', value: 76 },
  { name: '秘密曝光', value: 69 },
  { name: '甜虐救赎', value: 72 }
];

function renderMetrics() {
  document.getElementById('retention').textContent = `${metrics.retention.toFixed(1)}%`;
  document.getElementById('conversion').textContent = `${metrics.conversion.toFixed(1)}%`;
  document.getElementById('interaction').textContent = `${metrics.interaction.toFixed(1)}%`;
}

function renderTags() {
  const container = document.getElementById('tag-bars');
  container.innerHTML = tags
    .map(
      (tag) => `
      <div class="bar-row">
        <span>${tag.name}</span>
        <div class="bar"><span style="width:${tag.value}%"></span></div>
        <strong>${tag.value}</strong>
      </div>
    `
    )
    .join('');
}

function tweakMetrics() {
  metrics.retention = Math.min(95, metrics.retention + Math.random() * 0.9);
  metrics.conversion = Math.min(25, metrics.conversion + Math.random() * 0.35);
  metrics.interaction = Math.min(70, metrics.interaction + Math.random() * 0.8);

  tags.forEach((tag) => {
    tag.value = Math.min(95, Math.round(tag.value + Math.random() * 2));
  });

  renderMetrics();
  renderTags();
}

renderMetrics();
renderTags();
