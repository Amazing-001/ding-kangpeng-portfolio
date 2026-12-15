// 移动端菜单切换
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // 点击链接后关闭菜单
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

// 作品集筛选功能
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('#portfolioGrid .featured-card');

function selectFilter(button) {
  const filter = button.dataset.filter;

  filterBtns.forEach(option => {
    const isSelected = option === button;
    option.classList.toggle('active', isSelected);
    option.setAttribute('aria-pressed', String(isSelected));
  });

  cards.forEach(card => {
    const isVisible = filter === 'all' || card.dataset.category === filter;
    card.style.display = isVisible ? '' : 'none';
    card.style.animation = isVisible ? 'fadeIn 0.4s ease' : '';
  });
}

filterBtns.forEach(button => {
  button.addEventListener('click', () => selectFilter(button));
});

const category = new URLSearchParams(window.location.search).get('category');
const initialFilter = Array.from(filterBtns).find(button => button.dataset.filter === category);
if (initialFilter) selectFilter(initialFilter);

// 导航栏滚动效果
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.06)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

// 淡入动画
const style = document.createElement('style');
style.textContent = '@keyframes fadeIn { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }';
document.head.appendChild(style);
