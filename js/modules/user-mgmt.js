// 渲染研究人员列表
function renderUserList(filter = '') {
    const filtered = researchers.filter(u => u.name.includes(filter));
    if (filtered.length === 0) {
        return `<p style="text-align: center; color: #666;">暂无搜索结果</p>`;
    }
    return filtered.map((u) => `
        <div class="user-item">
            <span class="user-name">${u.name}</span>
            <span class="user-role">${u.role}</span>
            ${u.name === '研究员A' ? '' : `<button class="btn btn-delete" data-name="${u.name}">删除</button>`}
        </div>
    `).join('');
}

// 用户管理页面事件绑定
function bindUserMgmtEvents() {
    const addBtn = document.getElementById('btn-add-researcher');
    const searchBtn = document.getElementById('btn-search-researcher');
    const input = document.getElementById('researcher-name-input');
    const listContainer = document.getElementById('user-list-container');
    const roleContainer = document.getElementById('role-selection-container');
    const roleOptions = document.querySelectorAll('.role-option');
    const cancelAddBtn = document.getElementById('btn-cancel-add');

    if (addBtn) {
        addBtn.addEventListener('click', () => {
            const name = input.value.trim();
            if (name) {
                // 检查重名
                if (researchers.some(u => u.name === name)) {
                    alert('该姓名已存在，请重新输入');
                    return;
                }
                // 显示角色选择
                roleContainer.style.display = 'block';
            } else {
                alert('请输入姓名');
            }
        });
    }

    if (roleOptions) {
        roleOptions.forEach(btn => {
            btn.addEventListener('click', () => {
                const name = input.value.trim();
                const role = btn.getAttribute('data-role');
                
                if (role === '管理员') {
                    const password = prompt('请输入管理员密码：');
                    if (password !== '123456') {
                        alert('密码错误，添加失败！');
                        return;
                    }
                }
                
                researchers.push({ name, role });
                saveResearchers(); // 保存到 localStorage
                input.value = '';
                roleContainer.style.display = 'none';
                listContainer.innerHTML = renderUserList();
                bindDeleteEvents();
                alert('添加成功！');
            });
        });
    }

    if (cancelAddBtn) {
        cancelAddBtn.addEventListener('click', () => {
            roleContainer.style.display = 'none';
        });
    }

    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const filter = input.value.trim();
            listContainer.innerHTML = renderUserList(filter);
            bindDeleteEvents();
        });
    }

    // 初始绑定删除事件
    bindDeleteEvents();
}

// 绑定删除按钮事件
function bindDeleteEvents() {
    const deleteBtns = document.querySelectorAll('.btn-delete');
    const listContainer = document.getElementById('user-list-container');
    const input = document.getElementById('researcher-name-input');

    deleteBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const nameToDelete = e.target.getAttribute('data-name');
            
            // 验证管理员密码
            const password = prompt('删除此研究人员需要输入管理员密码：');
            if (password === '123456') {
                const index = researchers.findIndex(u => u.name === nameToDelete);
                if (index !== -1) {
                    researchers.splice(index, 1);
                    saveResearchers(); // 保存到 localStorage
                    const filter = input ? input.value.trim() : '';
                    listContainer.innerHTML = renderUserList(filter);
                    bindDeleteEvents();
                    alert('删除成功');
                }
            } else {
                alert('密码错误，删除失败！');
            }
        });
    });
}
