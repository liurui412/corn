// 存储研究人员列表
let defaultResearchers = [
    { name: '研究员A', role: '高级管理员' },
    { name: '研究员B', role: '助理研究员' }
];

// 从 localStorage 加载或使用默认值
let researchers = JSON.parse(localStorage.getItem('researchers')) || defaultResearchers;

// 保存研究人员到 localStorage 的函数
function saveResearchers() {
    localStorage.setItem('researchers', JSON.stringify(researchers));
}

// 临时存储检测状态（不持久化，刷新或退出即清空）
let tempSessionData = {
    grainTrait: {
        image: null,
        resultVisible: false
    },
    healthQuality: {
        image: null,
        resultVisible: false
    },
    stomataDetect: {
        image: null,
        resultVisible: false
    }
};

// 历史检测数据
const grainHistoryData = [
    { date: '2025.01.15', researcher: '研究员 B', machine: '检测台 4', count: 120, weight: 37.9, ratio: 1.5 },
    { date: '2025.01.23', researcher: '研究员 B', machine: '检测台 2', count: 50, weight: 15.7, ratio: 1.27 },
    { date: '2025.02.01', researcher: '研究员 B', machine: '检测台 3', count: 140, weight: 44.8, ratio: 1.57 },
    { date: '2025.02.09', researcher: '研究员 A', machine: '检测台 4', count: 100, weight: 30.1, ratio: 1.38 },
    { date: '2025.02.15', researcher: '研究员 A', machine: '检测台 1', count: 50, weight: 14.2, ratio: 1.25 },
    { date: '2025.02.23', researcher: '研究员 B', machine: '检测台 1', count: 110, weight: 34.5, ratio: 1.46 },
    { date: '2025.03.01', researcher: '研究员 B', machine: '检测台 5', count: 100, weight: 30.5, ratio: 1.39 },
    { date: '2025.03.09', researcher: '研究员 B', machine: '检测台 3', count: 80, weight: 24.1, ratio: 1.35 },
    { date: '2025.03.15', researcher: '研究员 A', machine: '检测台 2', count: 110, weight: 33.8, ratio: 1.45 },
    { date: '2025.03.23', researcher: '研究员 B', machine: '检测台 5', count: 95, weight: 29.8, ratio: 1.43 },
    { date: '2025.03.30', researcher: '研究员 B', machine: '检测台 4', count: 85, weight: 25.1, ratio: 1.36 },
    { date: '2025.04.01', researcher: '研究员 A', machine: '检测台 3', count: 100, weight: 32.5, ratio: 1.42 },
    { date: '2025.04.08', researcher: '研究员 A', machine: '检测台 2', count: 130, weight: 41.5, ratio: 1.54 },
    { date: '2025.04.12', researcher: '研究员 A', machine: '检测台 1', count: 130, weight: 42.7, ratio: 1.55 },
    { date: '2025.04.15', researcher: '研究员 A', machine: '检测台 5', count: 80, weight: 24.8, ratio: 1.35 },
    { date: '2025.04.22', researcher: '研究员 B', machine: '检测台 4', count: 95, weight: 28.2, ratio: 1.4 },
    { date: '2025.04.26', researcher: '研究员 B', machine: '检测台 3', count: 70, weight: 20.1, ratio: 1.3 },
    { date: '2025.05.02', researcher: '研究员 B', machine: '检测台 1', count: 120, weight: 38.7, ratio: 1.51 },
    { date: '2025.05.09', researcher: '研究员 B', machine: '检测台 3', count: 150, weight: 47.6, ratio: 1.6 },
    { date: '2025.05.13', researcher: '研究员 A', machine: '检测台 4', count: 100, weight: 32.1, ratio: 1.41 },
    { date: '2025.05.18', researcher: '研究员 A', machine: '检测台 2', count: 90, weight: 27.3, ratio: 1.39 },
    { date: '2025.05.23', researcher: '研究员 B', machine: '检测台 1', count: 70, weight: 21.3, ratio: 1.32 },
    { date: '2025.05.27', researcher: '研究员 B', machine: '检测台 2', count: 85, weight: 26.8, ratio: 1.39 },
    { date: '2025.06.03', researcher: '研究员 B', machine: '检测台 4', count: 150, weight: 46.2, ratio: 1.58 },
    { date: '2025.06.10', researcher: '研究员 A', machine: '检测台 5', count: 100, weight: 32.9, ratio: 1.44 },
    { date: '2025.06.14', researcher: '研究员 A', machine: '检测台 5', count: 120, weight: 38.1, ratio: 1.5 },
    { date: '2025.06.17', researcher: '研究员 A', machine: '检测台 3', count: 70, weight: 20.5, ratio: 1.31 },
    { date: '2025.06.24', researcher: '研究员 A', machine: '检测台 2', count: 80, weight: 25.3, ratio: 1.37 },
    { date: '2025.06.28', researcher: '研究员 B', machine: '检测台 1', count: 90, weight: 27.1, ratio: 1.4 },
    { date: '2025.07.01', researcher: '研究员 B', machine: '检测台 1', count: 110, weight: 34.9, ratio: 1.47 },
    { date: '2025.07.08', researcher: '研究员 A', machine: '检测台 4', count: 120, weight: 39.2, ratio: 1.52 },
    { date: '2025.07.12', researcher: '研究员 A', machine: '检测台 3', count: 140, weight: 43.9, ratio: 1.58 },
    { date: '2025.07.15', researcher: '研究员 B', machine: '检测台 5', count: 95, weight: 29.1, ratio: 1.41 },
    { date: '2025.07.22', researcher: '研究员 A', machine: '检测台 3', count: 90, weight: 27.9, ratio: 1.41 },
    { date: '2025.07.26', researcher: '研究员 A', machine: '检测台 4', count: 60, weight: 17.2, ratio: 1.26 },
    { date: '2025.08.02', researcher: '研究员 A', machine: '检测台 2', count: 130, weight: 40.8, ratio: 1.53 },
    { date: '2025.08.09', researcher: '研究员 A', machine: '检测台 1', count: 140, weight: 45.5, ratio: 1.59 },
    { date: '2025.08.16', researcher: '研究员 A', machine: '检测台 4', count: 85, weight: 25.9, ratio: 1.37 },
    { date: '2025.08.23', researcher: '研究员 B', machine: '检测台 5', count: 60, weight: 18.5, ratio: 1.29 },
    { date: '2025.09.01', researcher: '研究员 A', machine: '检测台 3', count: 140, weight: 43.5, ratio: 1.56 },
    { date: '2025.09.08', researcher: '研究员 A', machine: '检测台 4', count: 100, weight: 31.8, ratio: 1.42 },
    { date: '2025.09.15', researcher: '研究员 B', machine: '检测台 1', count: 60, weight: 17.8, ratio: 1.28 },
    { date: '2025.09.22', researcher: '研究员 B', machine: '检测台 1', count: 110, weight: 36.3, ratio: 1.49 },
    { date: '2025.10.01', researcher: '研究员 A', machine: '检测台 5', count: 100, weight: 31.2, ratio: 1.4 },
    { date: '2025.10.09', researcher: '研究员 A', machine: '检测台 3', count: 75, weight: 22.8, ratio: 1.34 },
    { date: '2025.10.15', researcher: '研究员 B', machine: '检测台 2', count: 110, weight: 35.6, ratio: 1.48 },
    { date: '2025.10.23', researcher: '研究员 B', machine: '检测台 5', count: 130, weight: 40.3, ratio: 1.53 },
    { date: '2025.11.01', researcher: '研究员 B', machine: '检测台 4', count: 75, weight: 22.1, ratio: 1.33 },
    { date: '2025.11.09', researcher: '研究员 B', machine: '检测台 2', count: 85, weight: 26.4, ratio: 1.39 },
    { date: '2025.11.15', researcher: '研究员 B', machine: '检测台 3', count: 130, weight: 39.7, ratio: 1.52 },
    { date: '2025.11.23', researcher: '研究员 B', machine: '检测台 4', count: 100, weight: 33.5, ratio: 1.45 },
    { date: '2025.12.01', researcher: '研究员 B', machine: '检测台 1', count: 80, weight: 23.9, ratio: 1.34 },
    { date: '2025.12.09', researcher: '研究员 A', machine: '检测台 1', count: 90, weight: 28.7, ratio: 1.42 },
    { date: '2025.12.15', researcher: '研究员 B', machine: '检测台 5', count: 100, weight: 33.1, ratio: 1.43 },
    { date: '2025.12.23', researcher: '研究员 B', machine: '检测台 3', count: 120, weight: 38.5, ratio: 1.51 },
    { date: '2026.01.01', researcher: '研究员 A', machine: '检测台 2', count: 90, weight: 26.5, ratio: 1.38 },
    { date: '2026.01.09', researcher: '研究员 B', machine: '检测台 5', count: 150, weight: 48.9, ratio: 1.62 }
];
