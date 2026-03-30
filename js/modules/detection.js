function bindUploadEvents() {
    // 籽粒上传
    const grainUpload = document.getElementById('grain-upload');
    const btnAnalyzeGrain = document.getElementById('btn-analyze-grain');
    const grainResult = document.getElementById('grain-result');
    const grainPreviewImg = document.getElementById('grain-preview-img');
    const grainPreview = document.getElementById('grain-preview');

    // 恢复籽粒性状检测状态
    if (tempSessionData.grainTrait.image) {
        if (grainPreviewImg) grainPreviewImg.src = tempSessionData.grainTrait.image;
        if (grainPreview) grainPreview.style.display = 'block';
        if (btnAnalyzeGrain) btnAnalyzeGrain.style.display = tempSessionData.grainTrait.resultVisible ? 'none' : 'block';
        if (grainResult) {
            grainResult.style.display = tempSessionData.grainTrait.resultVisible ? 'block' : 'none';
            if (tempSessionData.grainTrait.resultVisible) {
                drawGrainChart();
                // 重新绑定保存结果按钮
                const btnSaveResult = document.getElementById('btn-save-grain-result');
                if (btnSaveResult) {
                    btnSaveResult.onclick = () => {
                        saveGrainResult();
                    };
                }
            }
        }
    }

    if (grainUpload) {
        grainUpload.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const imageData = event.target.result;
                    tempSessionData.grainTrait.image = imageData;
                    tempSessionData.grainTrait.resultVisible = false;
                    
                    if (grainPreviewImg) grainPreviewImg.src = imageData;
                    if (grainPreview) {
                        grainPreview.style.display = 'block';
                        grainPreview.classList.add('fade-in');
                    }
                    if (btnAnalyzeGrain) btnAnalyzeGrain.style.display = 'block';
                    if (grainResult) grainResult.style.display = 'none';
                };
                reader.readAsDataURL(file);
            }
        });
    }
    if (btnAnalyzeGrain) {
        btnAnalyzeGrain.addEventListener('click', () => {
            showLoadingOverlay(() => {
                if (grainResult) {
                    tempSessionData.grainTrait.resultVisible = true;
                    btnAnalyzeGrain.style.display = 'none';
                    grainResult.style.display = 'block';
                    grainResult.classList.add('fade-in');
                    // 绘制柱形图
                    drawGrainChart();
                    alert('分析完成！');

                    // 绑定保存结果按钮
                    const btnSaveResult = document.getElementById('btn-save-grain-result');
                    if (btnSaveResult) {
                        btnSaveResult.onclick = () => {
                            saveGrainResult();
                        };
                    }

                    // 将结果添加到历史数据
                    const now = new Date();
                    const dateStr = `${now.getFullYear()}.${now.getMonth() + 1}.${now.getDate()}`;
                    grainHistoryData.push({
                        date: dateStr,
                        researcher: '研究员 A',
                        machine: '检测台 1',
                        count: 34,
                        weight: '未测量',
                        ratio: 1.43
                    });
                    // 重新渲染历史表格并显示最后一页
                    initGrainHistoryTable();
                }
            });
        });
    }

    // 健康品质上传
    const healthUpload = document.getElementById('health-upload');
    const btnAnalyzeHealth = document.getElementById('btn-analyze-health');
    const healthResult = document.getElementById('health-result');
    const healthPreviewImg = document.getElementById('health-preview-img');
    const healthResultImg = document.getElementById('health-result-img');
    const healthPreview = document.getElementById('health-preview');

    // 恢复健康品质检测状态
    if (tempSessionData.healthQuality.image) {
        if (healthPreviewImg) healthPreviewImg.src = tempSessionData.healthQuality.image;
        if (healthResultImg) healthResultImg.src = 'picture/首页轮播图片2.png';
        if (healthPreview) healthPreview.style.display = 'block';
        if (btnAnalyzeHealth) btnAnalyzeHealth.style.display = tempSessionData.healthQuality.resultVisible ? 'none' : 'block';
        if (healthResult) {
            healthResult.style.display = tempSessionData.healthQuality.resultVisible ? 'flex' : 'none';
            if (tempSessionData.healthQuality.resultVisible && healthResultImg) {
                healthResultImg.onclick = () => {
                    showImageModal(healthResultImg.src);
                };
            }
        }
    }

    if (healthUpload) {
        healthUpload.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const imageData = event.target.result;
                    tempSessionData.healthQuality.image = imageData;
                    tempSessionData.healthQuality.resultVisible = false;

                    if (healthPreviewImg) healthPreviewImg.src = imageData;
                    if (healthResultImg) healthResultImg.src = 'picture/首页轮播图片2.png';
                    if (healthPreview) healthPreview.style.display = 'block';
                    if (btnAnalyzeHealth) btnAnalyzeHealth.style.display = 'block';
                    if (healthResult) healthResult.style.display = 'none';
                };
                reader.readAsDataURL(file);
            }
        });
    }
    if (btnAnalyzeHealth) {
        btnAnalyzeHealth.addEventListener('click', () => {
            showLoadingOverlay(() => {
                if (healthResult) {
                    tempSessionData.healthQuality.resultVisible = true;
                    btnAnalyzeHealth.style.display = 'none';
                    healthResult.style.display = 'flex';
                    healthResult.classList.add('fade-in');
                    alert('品质检测完成！');
                    
                    // 绑定检测结果图片点击放大
                    if (healthResultImg) {
                        healthResultImg.onclick = () => {
                            showImageModal(healthResultImg.src);
                        };
                    }
                }
            });
        });
    }

    // 玉米气孔检测（新重构功能）
    const stomataDetectUpload = document.getElementById('stomata-detect-upload');
    const btnAnalyzeStomataDetect = document.getElementById('btn-analyze-stomata-detect');
    const stomataDetectResult = document.getElementById('stomata-detect-result');
    const stomataDetectPreviewImg = document.getElementById('stomata-detect-preview-img');
    const stomataDetectResultImg = document.getElementById('stomata-detect-result-img');
    const stomataDetectPreview = document.getElementById('stomata-detect-preview');

    // 恢复气孔检测状态
    if (tempSessionData.stomataDetect.image) {
        if (stomataDetectPreviewImg) stomataDetectPreviewImg.src = tempSessionData.stomataDetect.image;
        if (stomataDetectPreview) stomataDetectPreview.style.display = 'block';
        if (btnAnalyzeStomataDetect) btnAnalyzeStomataDetect.style.display = tempSessionData.stomataDetect.resultVisible ? 'none' : 'block';
        if (stomataDetectResult) {
            stomataDetectResult.style.display = tempSessionData.stomataDetect.resultVisible ? 'flex' : 'none';
            if (tempSessionData.stomataDetect.resultVisible && stomataDetectResultImg) {
                stomataDetectResultImg.onclick = () => {
                    showImageModal(stomataDetectResultImg.src);
                };
            }
        }
    }

    if (stomataDetectUpload) {
        stomataDetectUpload.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const imageData = event.target.result;
                    tempSessionData.stomataDetect.image = imageData;
                    tempSessionData.stomataDetect.resultVisible = false;

                    if (stomataDetectPreviewImg) stomataDetectPreviewImg.src = imageData;
                    if (stomataDetectPreview) {
                        stomataDetectPreview.style.display = 'block';
                    }
                    if (btnAnalyzeStomataDetect) btnAnalyzeStomataDetect.style.display = 'block';
                    if (stomataDetectResult) stomataDetectResult.style.display = 'none';
                };
                reader.readAsDataURL(file);
            }
        });
    }
    if (btnAnalyzeStomataDetect) {
        btnAnalyzeStomataDetect.addEventListener('click', () => {
            showLoadingOverlay(() => {
                if (stomataDetectResult) {
                    tempSessionData.stomataDetect.resultVisible = true;
                    btnAnalyzeStomataDetect.style.display = 'none';
                    stomataDetectResult.style.display = 'flex';
                    stomataDetectResult.classList.add('fade-in');
                    alert('气孔检测分析完成！');

                    // 绑定气孔检测结果图片点击放大
                    if (stomataDetectResultImg) {
                        stomataDetectResultImg.onclick = () => {
                            showImageModal(stomataDetectResultImg.src);
                        };
                    }
                }
            });
        });
    }
}

// 绑定技术介绍图片点击事件
function bindTechImageEvents() {
    // 选择所有技术介绍区域的图片
    const techImages = document.querySelectorAll('.tech-info img');
    techImages.forEach(img => {
        img.addEventListener('click', () => {
            showImageModal(img.src);
        });
    });
}
