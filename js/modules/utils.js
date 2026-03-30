// 显示加载动画
function showLoadingOverlay(callback) {
    let overlay = document.getElementById('global-loading-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'global-loading-overlay';
        overlay.className = 'loading-overlay';
        overlay.innerHTML = `
            <div class="loading-content">
                <div class="loading-spinner"></div>
                <div class="loading-text">分析中... ...</div>
            </div>
        `;
        document.body.appendChild(overlay);
    }
    
    overlay.style.display = 'flex';
    
    // 2~3s 后执行回调并关闭
    const delay = 2000 + Math.random() * 1000;
    setTimeout(() => {
        overlay.style.display = 'none';
        if (callback) callback();
    }, delay);
}

// 显示图片放大模态框
function showImageModal(src) {
    let modal = document.getElementById('global-image-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'global-image-modal';
        modal.className = 'image-modal';
        modal.innerHTML = `<img src="" alt="Zoomed Image">`;
        document.body.appendChild(modal);
        
        modal.addEventListener('click', () => {
            modal.classList.remove('show');
            setTimeout(() => modal.style.display = 'none', 300);
        });
    }
    
    const modalImg = modal.querySelector('img');
    modalImg.src = src;
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('show'), 10);
}

// 绘制籽粒性状柱形图
function drawGrainChart() {
    const canvas = document.getElementById('grain-bar-chart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    const data = [
        { label: '总籽粒数', value: 34 },
        { label: '粒长', value: 12 },
        { label: '粒宽', value: 8 },
        { label: '粒厚', value: 3 },
        { label: '长宽比', value: 1.43 },
        { label: '粒面积', value: 54.95 },
        { label: '百粒长', value: 48 },
        { label: '粒周长', value: 26.24 }
    ];

    const paddingLeft = 50;
    const paddingBottom = 60;
    const paddingTop = 30;
    const paddingRight = 30;
    const chartWidth = rect.width - paddingLeft - paddingRight;
    const chartHeight = rect.height - paddingTop - paddingBottom;
    const barWidth = chartWidth / data.length * 0.6;
    const gap = chartWidth / data.length * 0.4;
    const maxValue = 60;
    const stepCount = 10;

    let hoverIndex = -1;

    function render() {
        ctx.clearRect(0, 0, rect.width, rect.height);

        // 1. 绘制参考线
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.font = '10px Arial';
        ctx.fillStyle = '#ddd'; // 改为浅灰色
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)'; // 改为半透明白色
        for (let i = 0; i <= stepCount; i++) {
            const val = (maxValue / stepCount) * i;
            const y = rect.height - paddingBottom - (val / maxValue) * chartHeight;
            ctx.fillText(val, paddingLeft - 10, y);
            if (i > 0) {
                ctx.beginPath();
                ctx.moveTo(paddingLeft, y);
                ctx.lineTo(rect.width - paddingRight, y);
                ctx.stroke();
            }
        }

        // 2. 绘制坐标轴
        ctx.beginPath();
        ctx.strokeStyle = '#fff'; // 改为白色
        ctx.lineWidth = 1;
        ctx.moveTo(paddingLeft, paddingTop);
        ctx.lineTo(paddingLeft, rect.height - paddingBottom);
        ctx.lineTo(rect.width - paddingRight, rect.height - paddingBottom);
        ctx.stroke();

        // 3. 绘制柱子
        data.forEach((item, i) => {
            const h = (item.value / maxValue) * chartHeight;
            const x = paddingLeft + i * (barWidth + gap) + gap / 2;
            const y = rect.height - paddingBottom - h;

            // 悬停高亮效果
            const isHovered = i === hoverIndex;
            const gradient = ctx.createLinearGradient(x, y, x, rect.height - paddingBottom);
            if (isHovered) {
                gradient.addColorStop(0, '#ffcc00'); // 更亮
                gradient.addColorStop(1, '#ff9900');
            } else {
                gradient.addColorStop(0, i % 2 === 0 ? '#f39c12' : '#e67e22');
                gradient.addColorStop(1, i % 2 === 0 ? '#f1c40f' : '#d35400');
            }
            
            ctx.fillStyle = gradient;
            ctx.fillRect(x, y, barWidth, h);

            // 绘制顶部数值
            ctx.fillStyle = isHovered ? '#fff' : '#ddd';
            ctx.textAlign = 'center';
            ctx.font = isHovered ? 'bold 11px Arial' : '10px Arial';
            ctx.fillText(item.value, x + barWidth / 2, y - 8);

            // 绘制标签
            ctx.save();
            ctx.translate(x + barWidth / 2, rect.height - paddingBottom + 10);
            ctx.rotate(Math.PI / 4);
            ctx.textAlign = 'left';
            ctx.fillStyle = isHovered ? '#fff' : '#ccc';
            ctx.fillText(item.label, 0, 0);
            ctx.restore();

            // 如果被悬停，绘制 Tooltip
            if (isHovered) {
                const tooltipW = 80;
                const tooltipH = 45;
                const tx = x + barWidth / 2 - tooltipW / 2;
                const ty = y - tooltipH - 15;

                // Tooltip 背景
                ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
                ctx.beginPath();
                ctx.roundRect(tx, ty, tooltipW, tooltipH, 5);
                ctx.fill();

                // Tooltip 文字
                ctx.fillStyle = '#fff';
                ctx.textAlign = 'center';
                ctx.font = 'bold 12px Arial';
                ctx.fillText(item.label, tx + tooltipW / 2, ty + 18);
                
                // 绘制黄色小方块 + 数值
                ctx.fillStyle = '#f1c40f';
                ctx.fillRect(tx + 15, ty + 25, 10, 10);
                ctx.fillStyle = '#fff';
                ctx.textAlign = 'left';
                ctx.font = 'bold 12px Arial';
                ctx.fillText(item.value, tx + 30, ty + 34);
            }
        });
    }

    // 鼠标移动监听
    canvas.onmousemove = (e) => {
        const rect = canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        let newHoverIndex = -1;
        data.forEach((item, i) => {
            const x = paddingLeft + i * (barWidth + gap) + gap / 2;
            const h = (item.value / maxValue) * chartHeight;
            const y = rect.height - paddingBottom - h;

            if (mouseX >= x && mouseX <= x + barWidth && 
                mouseY >= y && mouseY <= rect.height - paddingBottom) {
                newHoverIndex = i;
            }
        });

        if (newHoverIndex !== hoverIndex) {
            hoverIndex = newHoverIndex;
            render();
        }
    };

    // 鼠标移出监听
    canvas.onmouseleave = () => {
        hoverIndex = -1;
        render();
    };

    // 初始渲染
    render();
}
