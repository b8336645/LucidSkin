const 選單按鈕 = document.querySelector('.選單按鈕');
const 選單 = document.querySelector('.選單');

// 手機版可點擊按鈕展開或收合導覽選單。
選單按鈕.addEventListener('click', () => {
  const 是否開啟 = 選單.classList.toggle('開啟');
  選單按鈕.setAttribute('aria-expanded', 是否開啟);
});

// 點選連結後自動收起選單，方便繼續閱讀內容。
document.querySelectorAll('.選單 a').forEach((連結) => {
  連結.addEventListener('click', () => {
    選單.classList.remove('開啟');
    選單按鈕.setAttribute('aria-expanded', 'false');
  });
});
