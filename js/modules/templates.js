// 页面内容模板
const pages = {
    'home': `
        <div class="home-page fade-in">
            <h1 class="main-title">深瞳识玉 玉米研究系统</h1>
            
            <div class="carousel-container-3d">
                <div class="carousel-item-3d prev">
                    <img src="picture/首页轮播图片5.png">
                </div>
                <div class="carousel-item-3d active">
                    <img src="picture/首页轮播图片1.png">
                </div>
                <div class="carousel-item-3d next">
                    <img src="picture/首页轮播图片6.png">
                </div>
                <div class="carousel-item-3d hidden">
                    <img src="picture/首页轮播图片3.jpg">
                </div>
            </div>

            <div class="round-cards">
                <div class="round-card">
                    <h3>品质分类准确率</h3>
                    <p class="highlight">94.12%</p>
                </div>
                <div class="round-card">
                    <p class="highlight">宏观 + 微观</p>
                    <h3>检测</h3>
                </div>
                <div class="round-card">
                    <h3>检测效率提升</h3>
                    <p class="highlight">10倍</p>
                </div>
            </div>

            <div class="core-functions">
                <h2 class="section-title">系统核心功能</h2>
                <div class="function-content">
                    <p><strong>籽粒性状检测 ：</strong>允许用户上传玉米粒图片，模拟分析后展示总籽粒数、粒长、粒宽等详细数据，并绘制了交互式的柱状图进行数据可视化。同时展示了历史记录，了解核心技术（YOLOv8n-rot-CSP）。</p>
                    <p><strong>健康品质检测 ：</strong>允许上传玉米籽粒图片，模拟分析后展示品质检测结果图片。</p>
                    <p><strong>玉米气孔检测 ：</strong>允许上传显微镜下的气孔图片，模拟分析后展示带有检测框的结果图，并列出详细的类别统计、检测框总数和长宽比信息。</p>
                </div>
            </div>
        </div>
    `,
    'user-mgmt': () => `
        <div class="user-mgmt-page fade-in">
            <h1 class="main-title">研究人员信息查询</h1>
            <div class="search-bar">
                <input type="text" id="researcher-name-input" placeholder="请输入研究人员姓名 例如：研究员A">
                <button class="btn btn-search" id="btn-search-researcher">搜索</button>
                <button class="btn btn-primary" id="btn-add-researcher">添加</button>
            </div>
            <!-- 添加角色选择区域 -->
            <div id="role-selection-container" style="display: none; margin-bottom: 20px; background: rgba(0,0,0,0.6); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.1); padding: 20px; border-radius: 12px; text-align: center; box-shadow: 0 8px 32px 0 rgba(0,0,0,0.37);">
                <p style="margin-bottom: 15px; color: #fff; font-weight: bold; font-size: 1.1rem; text-shadow: 0 2px 4px rgba(0,0,0,0.5);">请选择角色：</p>
                <div style="display: flex; justify-content: center; gap: 15px;">
                    <button class="btn btn-primary role-option" data-role="管理员" style="background: #f39c12; min-width: 100px;">管理员</button>
                    <button class="btn btn-primary role-option" data-role="助理研究员" style="background: #f39c12; min-width: 100px;">助理研究员</button>
                    <button class="btn btn-delete" id="btn-cancel-add" style="min-width: 80px;">取消</button>
                </div>
            </div>
            <div id="user-list-container" style="width: 70%; background: rgba(255,255,255,0.8); border-radius: 10px; padding: 20px; color: #333; max-height: 400px; overflow-y: auto;">
                ${renderUserList()}
            </div>
        </div>
    `,
    'grain-trait': `
        <div class="detect-page fade-in">
            <div class="upload-panel">
                <h2 style="margin-bottom: 20px;">上传玉米粒图片</h2>
                <input type="file" id="grain-upload" style="display: none;">
                <label for="grain-upload" class="btn btn-primary">选择文件</label>
                <p style="margin-top: 15px; font-size: 0.9rem;">支持 JPG, PNG 格式</p>
                <div id="grain-preview" style="margin-top: 20px; display: none;">
                    <img id="grain-preview-img" src="picture/籽粒性状检测3.png" style="max-width: 100%; border-radius: 10px;">
                </div>
                <button id="btn-analyze-grain" class="btn btn-search" style="margin-top: 20px; display: none;">点击分析</button>
            </div>
            <div class="result-panel" id="grain-result" style="display: none;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 2px solid var(--primary-color); padding-bottom: 10px;">
                    <h2 style="margin: 0; border: none; padding: 0;">检测数据统计</h2>
                    <button id="btn-save-grain-result" class="btn btn-primary" style="font-size: 0.85rem; padding: 5px 15px;">保存结果</button>
                </div>
                <table class="result-table">
                    <tr><th>总籽粒数</th><td>34 粒</td></tr>
                    <tr><th>粒长</th><td>12 mm</td></tr>
                    <tr><th>粒宽</th><td>8 mm</td></tr>
                    <tr><th>粒厚</th><td>3 mm</td></tr>
                    <tr><th>长宽比</th><td>1.43</td></tr>
                    <tr><th>粒面积</th><td>54.95 mm²</td></tr>
                    <tr><th>百粒长</th><td>48 mm</td></tr>
                    <tr><th>粒周长</th><td>26.24 mm</td></tr>
                </table>
                <h3 style="margin-top: 20px; font-size: 1rem; color: #f39c12;">数据可视化</h3>
                <div class="chart-container">
                    <canvas id="grain-bar-chart"></canvas>
                </div>
            </div>

            <!-- 历史记录区域 -->
            <div class="history-table-container">
                <h3 style="margin-bottom: 15px; color: var(--primary-color); text-align: center;">历史检测记录</h3>
                <div id="grain-history-table-wrapper">
                    <!-- 表格动态加载 -->
                </div>
                <div class="pagination-controls">
                    <button id="prev-page" class="btn btn-page">上一页</button>
                    <span id="page-info">第 1 / 1 页</span>
                    <button id="next-page" class="btn btn-page">下一页</button>
                    <button id="btn-download-history" class="btn btn-search" style="font-size: 0.85rem; padding: 5px 15px; border-radius: 8px;">下载表格</button>
                </div>
            </div>

            <div class="tech-info">
                <div class="tech-row">
                    <div class="tech-text">
                        <h3>核心技术: YOLOv8n-rot-CSP</h3>
                    </div>
                    <img src="picture/yolov8.png">
                </div>
                <div class="tech-row">
                    <img src="picture/旋转框.png">
                    <div class="tech-text" style="text-align: right;">
                        <h3>环形平滑标签CSL方法</h3>
                    </div>
                </div>
            </div>
        </div>
    `,
    'health-quality': `
        <div class="detect-page fade-in">
            <div class="upload-panel">
                <h2 style="margin-bottom: 20px;">品质检测上传</h2>
                <input type="file" id="health-upload" style="display: none;">
                <label for="health-upload" class="btn btn-primary">上传一张图片</label>
                <p style="margin-top: 15px; font-size: 0.9rem;">请上传需要检测的玉米籽粒图片</p>
                <div id="health-preview" style="margin-top: 20px; display: none;">
                    <img id="health-preview-img" src="" style="max-width: 100%; border-radius: 10px; border: 2px solid var(--primary-color);">
                </div>
                <button id="btn-analyze-health" class="btn btn-search" style="margin-top: 20px; display: none;">点击分析</button>
            </div>
            <div class="result-panel" id="health-result" style="display: none; flex-direction: column; align-items: center; justify-content: center;">
                <h2 style="margin-bottom: 20px;">检测结果展示</h2>
                <img id="health-result-img" src="picture/首页轮播图片2.png" style="max-width: 100%; border-radius: 10px; box-shadow: var(--card-shadow);">
            </div>
            <div class="tech-info">
                <div class="tech-row">
                    <div class="tech-text">
                        <h3>MobileViT 核心技术</h3>
                        <p style="margin-top: 15px; line-height: 1.8;">MobileViT 该模型结合了 MobileNetV2 的轻量级卷积特性与 Vision Transformer 的自注意力机制，既通过轻量级卷积减少训练量，又能利用自注意力机制进行全局特征提取。</p>
                    </div>
                    <img src="picture/mobile.png">
                </div>
            </div>
        </div>
    `,
    'stomata-detect': `
        <div class="detect-page fade-in">
            <div class="upload-panel">
                <h2 style="margin-bottom: 20px;">气孔检测上传</h2>
                <input type="file" id="stomata-detect-upload" style="display: none;">
                <label for="stomata-detect-upload" class="btn btn-primary">从设备上传图片</label>
                <p style="margin-top: 15px; font-size: 0.9rem;">请上传显微镜下的微观气孔图片</p>
                <div id="stomata-detect-preview" style="margin-top: 20px; display: none;">
                    <img id="stomata-detect-preview-img" src="" style="max-width: 100%; border-radius: 10px; border: 2px solid var(--primary-color);">
                </div>
                <button id="btn-analyze-stomata-detect" class="btn btn-search" style="margin-top: 20px; display: none;">点击分析</button>
            </div>
            <div class="result-panel" id="stomata-detect-result" style="display: none; flex-direction: column; align-items: center;">
                <h2 style="margin-bottom: 20px; border-bottom: 2px solid var(--primary-color); width: 100%; text-align: center; padding-bottom: 10px;">玉米气孔检测结果</h2>
                <img id="stomata-detect-result-img" src="picture/re.png" style="max-width: 100%; border-radius: 10px; box-shadow: var(--card-shadow); margin-bottom: 20px;">
                <div style="background: rgba(255,255,255,0.1); color: #fff; padding: 20px; border-radius: 10px; width: 100%; font-size: 0.9rem; line-height: 1.6;">
                    <p style="margin-bottom: 10px;"><strong>类别统计:</strong><br>stomata: 136 个</p>
                    <p style="margin-bottom: 10px;"><strong>检测框总数:</strong> 136 个</p>
                    <p style="margin-bottom: 10px;"><strong>长宽比信息:</strong><br>最小长宽比: 0.28<br>最大长宽比: 1.59<br>平均长宽比: 1.20</p>
                    <p><strong>检测框长宽比 (显示前 10 个，共 136 个):</strong><br>前 10 个：框 1:1.23  框 2:1.21  框 3:1.07  框 4:1.13  框 5:1.20  框 6:1.16  框 7:1.14  框 8:1.32  框 9:1.22  框 10:1.08</p>
                </div>
            </div>
            <div class="tech-info">
                <h3 style="text-align: center; font-size: 1.4rem; font-weight: bold; color: var(--primary-color); margin-bottom: 30px;">核心技术: StomaYOLO 检测玉米表型气孔细胞</h3>
                <div class="tech-row" style="justify-content: center;">
                    <img src="picture/孔1.png" style="width: 45%;">
                    <img src="picture/孔2.png" style="width: 45%;">
                </div>
            </div>
        </div>
    `
};
