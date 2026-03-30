document.addEventListener('DOMContentLoaded', () => {
    // 初始化登录模块
    initAuth();
    
    // 初始化导航模块
    initNavigation();
    
    // 默认不加载首页，等登录后由 initAuth 触发 switchPage('home')
});
