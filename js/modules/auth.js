// 登录逻辑
function initAuth() {
    const loginPage = document.getElementById('login-page');
    const appPage = document.getElementById('app');
    const btnLogin = document.getElementById('btn-login');
    const btnRegister = document.getElementById('btn-register');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');

    // 初始化默认管理员
    const defaultAdmin = { username: 'admin', password: '123456' };
    
    // 从 localStorage 获取注册过的用户
    function getRegisteredUsers() {
        const users = localStorage.getItem('registeredUsers');
        return users ? JSON.parse(users) : [];
    }

    if (btnLogin) {
        btnLogin.addEventListener('click', () => {
            const user = usernameInput.value.trim();
            const pass = passwordInput.value.trim();

            if (user === '' || pass === '') {
                alert('请输入用户名和密码');
                return;
            }

            const registeredUsers = getRegisteredUsers();
            
            // 校验 admin 或 已注册用户
            const isValid = (user === defaultAdmin.username && pass === defaultAdmin.password) ||
                          registeredUsers.some(u => u.username === user && u.password === pass);

            if (isValid) {
                // 登录成功
                loginPage.style.display = 'none';
                appPage.style.display = 'flex';
                
                // 持久化登录状态
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('currentUser', user);

                // 更新侧边栏用户名显示
                const userDisplay = document.getElementById('current-user-display');
                if (userDisplay) {
                    userDisplay.innerText = user;
                }

                // 绑定退出按钮事件
                const logoutBtn = document.getElementById('btn-logout');
                if (logoutBtn) {
                    logoutBtn.onclick = () => {
                        localStorage.removeItem('isLoggedIn');
                        localStorage.removeItem('currentUser');
                        window.location.reload(); // 刷新页面回到初始状态（登录页）
                    };
                }

                // 登录后默认加载首页
                switchPage('home');
            } else {
                alert('用户名或密码错误，请重试');
            }
        });

        // 支持回车登录
        [usernameInput, passwordInput].forEach(input => {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') btnLogin.click();
            });
        });
    }

    if (btnRegister) {
        btnRegister.addEventListener('click', () => {
            const regUser = prompt('请输入注册用户名:');
            if (regUser === null) return; // 用户取消
            if (regUser.trim() === '') {
                alert('用户名不能为空');
                return;
            }
            
            const regPass = prompt('请输入注册密码:');
            if (regPass === null) return; // 用户取消
            if (regPass.trim() === '') {
                alert('密码不能为空');
                return;
            }

            const registeredUsers = getRegisteredUsers();
            
            // 检查用户名是否已存在
            if (regUser === defaultAdmin.username || registeredUsers.some(u => u.username === regUser)) {
                alert('该用户名已存在，请换一个');
                return;
            }

            // 添加新用户
            registeredUsers.push({ username: regUser, password: regPass });
            localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
            
            alert('注册成功！请重新登录。');
            
            // 自动填充注册的信息方便登录
            usernameInput.value = regUser;
            passwordInput.value = regPass;
        });
    }

    // 检查是否已登录（用于页面刷新后恢复状态）
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const savedUser = localStorage.getItem('currentUser');
    if (isLoggedIn && savedUser) {
        loginPage.style.display = 'none';
        appPage.style.display = 'flex';
        
        // 更新侧边栏用户名显示
        const userDisplay = document.getElementById('current-user-display');
        if (userDisplay) {
            userDisplay.innerText = savedUser;
        }

        // 重新绑定退出按钮事件
        const logoutBtn = document.getElementById('btn-logout');
        if (logoutBtn) {
            logoutBtn.onclick = () => {
                localStorage.removeItem('isLoggedIn');
                localStorage.removeItem('currentUser');
                window.location.reload();
            };
        }

        // 刷新后默认加载首页
        switchPage('home');
    }
}
