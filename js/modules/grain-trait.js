let currentHistoryPage = 1;
const itemsPerPage = 10;
let historyAutoTimer = null;

function initGrainHistoryTable() {
    const wrapper = document.getElementById('grain-history-table-wrapper');
    const prevBtn = document.getElementById('prev-page');
    const nextBtn = document.getElementById('next-page');
    const pageInfo = document.getElementById('page-info');
    const downloadBtn = document.getElementById('btn-download-history');

    if (!wrapper) return;

    function renderTable(animationClass = '') {
        const totalPages = Math.ceil(grainHistoryData.length / itemsPerPage);
        if (currentHistoryPage > totalPages) currentHistoryPage = totalPages;
        if (currentHistoryPage < 1) currentHistoryPage = 1;

        const start = (currentHistoryPage - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        const pageData = grainHistoryData.slice(start, end);

        let html = `
            <table class="history-glass-table ${animationClass}">
                <thead>
                    <tr>
                        <th>时间</th>
                        <th>研究员</th>
                        <th>检测机器</th>
                        <th>总粒数 (粒)</th>
                        <th>总粒重 (g)</th>
                        <th>长宽比</th>
                    </tr>
                </thead>
                <tbody>
                    ${pageData.map(item => `
                        <tr>
                            <td>${item.date}</td>
                            <td>${item.researcher}</td>
                            <td>${item.machine}</td>
                            <td>${item.count}</td>
                            <td>${item.weight}</td>
                            <td>${item.ratio}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
        wrapper.innerHTML = html;
        pageInfo.innerText = `第 ${currentHistoryPage} / ${totalPages} 页`;
        
        prevBtn.disabled = currentHistoryPage === 1;
        nextBtn.disabled = currentHistoryPage === totalPages;
    }

    // 自动翻页逻辑
    function startAutoSlide() {
        stopAutoSlide();
        historyAutoTimer = setInterval(() => {
            const totalPages = Math.ceil(grainHistoryData.length / itemsPerPage);
            if (currentHistoryPage < totalPages) {
                currentHistoryPage++;
            } else {
                currentHistoryPage = 1;
            }
            renderTable('slide-in-right');
        }, 5000);
    }

    function stopAutoSlide() {
        if (historyAutoTimer) {
            clearInterval(historyAutoTimer);
            historyAutoTimer = null;
        }
    }

    // 鼠标悬停控制
    const container = document.querySelector('.history-table-container');
    if (container) {
        container.onmouseenter = stopAutoSlide;
        container.onmouseleave = startAutoSlide;
    }

    prevBtn.onclick = () => {
        if (currentHistoryPage > 1) {
            currentHistoryPage--;
            renderTable('slide-in-left');
            stopAutoSlide();
            startAutoSlide();
        }
    };

    nextBtn.onclick = () => {
        const totalPages = Math.ceil(grainHistoryData.length / itemsPerPage);
        if (currentHistoryPage < totalPages) {
            currentHistoryPage++;
            renderTable('slide-in-right');
            stopAutoSlide();
            startAutoSlide();
        }
    };

    if (downloadBtn) {
        downloadBtn.onclick = () => {
            const jsonStr = JSON.stringify(grainHistoryData, null, 4);
            const blob = new Blob([jsonStr], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `历史检测数据_${new Date().getTime()}.json`;
            link.click();
            URL.revokeObjectURL(url);
        };
    }

    // 初始渲染：默认显示最后一页
    currentHistoryPage = Math.ceil(grainHistoryData.length / itemsPerPage);
    renderTable();
    startAutoSlide();
}

// 保存检测结果
function saveGrainResult() {
    const data = {
        totalCount: '34 粒',
        length: '12 mm',
        width: '8 mm',
        thickness: '3 mm',
        ratio: '1.43',
        area: '54.95 mm²',
        hundredLength: '48 mm',
        perimeter: '26.24 mm',
        timestamp: new Date().toLocaleString()
    };

    // 1. 保存为 JSON
    const jsonStr = JSON.stringify(data, null, 4);
    const jsonBlob = new Blob([jsonStr], { type: 'application/json' });
    const jsonUrl = URL.createObjectURL(jsonBlob);
    const jsonLink = document.createElement('a');
    jsonLink.href = jsonUrl;
    jsonLink.download = `检测结果_${new Date().getTime()}.json`;
    jsonLink.click();
    URL.revokeObjectURL(jsonUrl);

    // 2. 保存为 Word (简单 HTML 格式)
    const canvas = document.getElementById('grain-bar-chart');
    const chartImage = canvas.toDataURL('image/png');
    
    const wordContent = `
        <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
        <head><meta charset='utf-8'><title>检测报告</title></head>
        <body>
            <h1 style='text-align:center;'>玉米籽粒性状检测报告</h1>
            <p>检测时间: ${data.timestamp}</p>
            <table border='1' style='width:100%; border-collapse:collapse;'>
                <tr><th style='background:#f2f2f2;'>项目</th><th style='background:#f2f2f2;'>数值</th></tr>
                <tr><td>总籽粒数</td><td>${data.totalCount}</td></tr>
                <tr><td>粒长</td><td>${data.length}</td></tr>
                <tr><td>粒宽</td><td>${data.width}</td></tr>
                <tr><td>粒厚</td><td>${data.thickness}</td></tr>
                <tr><td>长宽比</td><td>${data.ratio}</td></tr>
                <tr><td>粒面积</td><td>${data.area}</td></tr>
                <tr><td>百粒长</td><td>${data.hundredLength}</td></tr>
                <tr><td>粒周长</td><td>${data.perimeter}</td></tr>
            </table>
            <h3>数据可视化分析</h3>
            <img src="${chartImage}" style="width:500px;">
        </body>
        </html>
    `;
    
    const wordBlob = new Blob([wordContent], { type: 'application/msword' });
    const wordUrl = URL.createObjectURL(wordBlob);
    const wordLink = document.createElement('a');
    wordLink.href = wordUrl;
    wordLink.download = `检测报告_${new Date().getTime()}.doc`;
    wordLink.click();
    URL.revokeObjectURL(wordUrl);

    alert('结果已成功导出为 JSON 和 Word 文档！');
}
