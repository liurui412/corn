// 切换页面函数
function switchPage(pageId) {
    const contentArea = document.getElementById('content-area');
    const navItems = document.querySelectorAll('.nav-item');
    const pageContent = pages[pageId];
    
    contentArea.innerHTML = typeof pageContent === 'function' ? pageContent() : (pageContent || pages['home']);
    
    // 更新侧边栏状态
    navItems.forEach(item => {
        if (item.getAttribute('data-page') === pageId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // 重新绑定事件
    if (pageId === 'user-mgmt') {
        bindUserMgmtEvents();
    } else if (pageId === 'home') {
        initCarousel();
    } else if (pageId === 'grain-trait') {
        bindUploadEvents();
        bindTechImageEvents();
        initGrainHistoryTable(); // 初始化历史表格
    } else {
        bindUploadEvents();
        bindTechImageEvents(); // 绑定技术介绍图片点击放大
    }
}

// 轮播图逻辑
let carouselTimer = null;
function initCarousel() {
    if (carouselTimer) clearInterval(carouselTimer);
    
    const items = document.querySelectorAll('.carousel-item-3d');
    if (items.length === 0) return;

    let currentIndex = 0;
    const total = items.length;

    function updateCarousel() {
        items.forEach((item, i) => {
            item.className = 'carousel-item-3d';
            if (i === currentIndex) {
                item.classList.add('active');
            } else if (i === (currentIndex - 1 + total) % total) {
                item.classList.add('prev');
            } else if (i === (currentIndex + 1) % total) {
                item.classList.add('next');
            } else {
                item.classList.add('hidden');
            }
        });
    }

    carouselTimer = setInterval(() => {
        currentIndex = (currentIndex + 1) % total;
        updateCarousel();
    }, 3000);

    // 点击切换
    items.forEach((item, i) => {
        item.onclick = () => {
            currentIndex = i;
            updateCarousel();
            // 点击后重置定时器
            clearInterval(carouselTimer);
            carouselTimer = setInterval(() => {
                currentIndex = (currentIndex + 1) % total;
                updateCarousel();
            }, 3000);
        };
    });
}

function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const pageId = item.getAttribute('data-page');
            switchPage(pageId);
        });
    });
}
