const mockData = [
    { title: "道家思想：老子與《道德經》的現代價值", summary: "探讨道家核心思想及其在现代社会中的应用价值。", tags: ["哲学", "道德经", "中国哲学"], sources: 9, category: "人文哲学", url: "https://notebooklm.google.com/notebook/858f96e1-9549-4702-8640-5e3e60f0898a" },
    { title: "TGB_Notebook", summary: "TGB项目核心技术笔记 with 开发规划。", tags: ["项目", "技术", "TGB"], sources: 17, category: "技术开发", url: "https://notebooklm.google.com/notebook/9fd92291-9235-479d-bd9c-f06180668bec" },
    { title: "kortex notebooklm", summary: "Kortex系统集成方案 with 测试用例。", tags: ["Kortex", "AI"], sources: 22, category: "技术开发", url: "https://notebooklm.google.com/notebook/6f1470cc-4353-4dbf-ad11-78aceebfb8ad" },
    { title: "[GEMINI] 恒天海龙交易策略拆解", summary: "结合Gemini AI算力的交易策略复盘。", tags: ["交易", "策略", "Gemini"], sources: 1, category: "金融交易", url: "https://notebooklm.google.com/notebook/fe2db50a-bc8d-4239-81e0-05fb26d81ffa" },
    { title: "BBC Learning English", summary: "系统化英语学习资料库。", tags: ["语言", "英语", "學習"], sources: 50, category: "语言学习", url: "https://notebooklm.google.com/notebook/2e9f6b86-0230-4762-8e6d-76f1a37d278c" },
    { title: "頂級逻辑思維大腦", summary: "高端逻辑训练 with 思维模型整理。", tags: ["逻辑", "思维", "大脑", "中国哲学"], sources: 32, category: "个人成长", url: "https://notebooklm.google.com/notebook/e4950116-4042-45e7-9470-301040170369" },
    { title: "孙子兵法：军事哲学思想、企业管理与现代应用研究", summary: "军事哲学 in 现代管理中的应用研究。", tags: ["策略", "兵法", "中国哲学"], sources: 32, category: "人文哲学", url: "https://notebooklm.google.com/notebook/41f184ca-b87f-4629-a440-042d05cb2096" },
    { title: "孙子兵法译注", summary: "经典兵法著作的详尽译注 with 解析。", tags: ["经典", "文化", "中国哲学"], sources: 14, category: "人文哲学", url: "https://notebooklm.google.com/notebook/08bbebca-b7ff-4dbc-a2b2-f6efe3856623" },
    { title: "Dify教程【超入门系列】", summary: "Dify platform 快速上手 with 基础教程。", tags: ["Dify", "Agent", "教程"], sources: 7, category: "技术开发", url: "https://notebooklm.google.com/notebook/ccd9d45b-9dff-455a-9710-93f6ed9b4799" },
    { title: "Dify：开源Agentic工作流 with LLM应用开发平台Dify", summary: "深度解析Dify工作流 with 应用开发。", tags: ["Dify", "工作流", "技术"], sources: 14, category: "技术开发", url: "https://notebooklm.google.com/notebook/fc77ab7d-6c2b-4ce3-8ea1-ada6e33e541d" },
    { title: "思考，快与慢", summary: "认知决策领域的巅峰之作，探讨系统1 with 系统2。", tags: ["心理", "决策", "思维"], sources: 6, category: "个人成长", url: "https://notebooklm.google.com/notebook/77c0caac-5e25-4506-85bb-6f0f6585c2a0" },
    { title: "顶级交易系统 with 风控纪律库", summary: "交易系统的构建 with 严苛的风控体系。", tags: ["交易", "风控", "系统"], sources: 18, category: "金融交易", url: "https://notebooklm.google.com/notebook/ebf4e93f-0989-4175-8b98-f407dbfb62db" },
    { title: "NotebookLM 學習效率提升 with 提问技巧", summary: "掌握NotebookLM的高效使用方案。", tags: ["技巧", "学习", "效率"], sources: 1, category: "技术开发", url: "https://notebooklm.google.com/notebook/ac8d99ea-7c92-444a-9e1a-788bdb04c265" },
    { title: "格式塔理论：从心理治疗到神经网络", summary: "跨学科探讨格式塔心理学 with 现代技术。", tags: ["理论", "心理", "哲学", "中国哲学"], sources: 8, category: "人文哲学", url: "https://notebooklm.google.com/notebook/9a5c5a39-2593-42c3-abf7-4f81ba2e7583" },
    { title: "《沉思錄》", summary: "马可·奥勒留的斯多葛派哲学随想录。", tags: ["哲学", "斯多葛", "人文", "中国哲学"], sources: 8, category: "人文哲学", url: "https://notebooklm.google.com/notebook/95f5289b-47ee-486e-a415-306ac5c58d5c" },
    { title: "人性的多重面向 with 叙事探索", summary: "人类心理多样性 with 行为叙事的深度剖析。", tags: ["人性", "叙事", "心理"], sources: 9, category: "人文哲学", url: "https://notebooklm.google.com/notebook/6fae28b1-ef56-414a-8eda-d2c0a2098568" },
    { title: "趋势 with 容量：完美的市场切换", summary: "市场趋势研判 with 容量管理的核心策略。", tags: ["市场", "趋势", "交易"], sources: 5, category: "金融交易", url: "https://notebooklm.google.com/notebook/cd4a376e-02e7-40c0-be23-823dc7853cc3" },
    { title: "頂級思維大腦 (1)", summary: "个人认知升级的底层逻辑 with 思维导图。", tags: ["思维", "进化", "大脑"], sources: 30, category: "个人成长", url: "https://notebooklm.google.com/notebook/49b90c9f-66db-4e48-868b-00cb88f40256" },
    { title: "人性、本性 with 道德伦理的跨学科探讨", summary: "伦理学 with 生物本性的深度探讨。", tags: ["伦理", "跨学科", "哲学"], sources: 41, category: "人文哲学", url: "https://notebooklm.google.com/notebook/ce1eaa97-7ec6-4314-8765-b653e7810157" },
    { title: "頂級思維大腦 (2)", summary: "思维深度广度训练营核心讲义。", tags: ["逻辑", "深度", "思维"], sources: 23, category: "个人成长", url: "https://notebooklm.google.com/notebook/afdbdd35-c1fa-4b70-88df-33603c3ef8f8" },
    { title: "以交易为生：心理、技术 with 实战指南", summary: "亚历山大·埃尔德博士的交易圣经。", tags: ["书单", "实战", "交易"], sources: 18, category: "金融交易", url: "https://notebooklm.google.com/notebook/473645c2-5d23-43b6-aec8-434777f8cc3b" },
    { title: "弗洛伊德", summary: "精神分析学派创始人的核心理论梳理。", tags: ["心理", "解析", "哲学"], sources: 2, category: "人文哲学", url: "https://notebooklm.google.com/notebook/3e5109e8-c7ed-4bec-988c-e1e083a04b4c" },
    { title: "交易心理分析", summary: "马克·道格拉斯关于概率思维的指导。", tags: ["心理", "交易", "策略"], sources: 18, category: "金融交易", url: "https://notebooklm.google.com/notebook/36bd96c7-5eb1-43fc-abf7-163e9eca745f" },
    { title: "传习录", summary: "王阳明心学体系的核心语录集。", tags: ["心学", "王阳明", "中国哲学"], sources: 9, category: "人文哲学", url: "https://notebooklm.google.com/notebook/296e1e8c-8e58-4575-a12a-ad7832b72b2b" },
    { title: "股票大作手回忆录", summary: "利弗莫尔的交易传奇 with 失败反思。", tags: ["传奇", "投机", "股票"], sources: 31, category: "金融交易", url: "https://notebooklm.google.com/notebook/287f1dbc-43cf-4431-8831-10c3e9b77e2a" },
    { title: "ICT 2022 门徒训练介绍", summary: "Inner Circle Trader 核心交易逻辑梳理。", tags: ["ICT", "门徒", "交易"], sources: 15, category: "金融交易", url: "https://notebooklm.google.com/notebook/1d2bd6e2-aa17-4952-9a6d-e543ec58d3ba" },
    { title: "量价分析：威科夫盘口解读方法", summary: "经典的量价关系 with 庄家行为分析。", tags: ["量价", "威科夫", "交易"], sources: 1, category: "金融交易", url: "https://notebooklm.google.com/notebook/0ea2ea46-bc92-46fc-b93e-7ef3dc86fd31" }
];

const categories = [
    { id: 'all', name: '所有分类' },
    { id: '人文哲学', name: '人文哲学' },
    { id: '技术开发', name: '技术开发' },
    { id: '金融交易', name: '金融交易' },
    { id: '语言学习', name: '语言学习' },
    { id: '个人成长', name: '个人成长' }
];

function renderNotebooks(filter = '', currentCategory = 'all') {
    const grid = document.getElementById('notebooks-grid');
    grid.innerHTML = '';
    
    const filteredData = mockData.filter(nb => {
        const titleMatch = nb.title.toLowerCase().includes(filter.toLowerCase());
        const summaryMatch = nb.summary.toLowerCase().includes(filter.toLowerCase());
        const tagsMatch = nb.tags.some(tag => tag.toLowerCase().includes(filter.toLowerCase()));
        const categoryMatch = currentCategory === 'all' || nb.category === currentCategory;
        return (titleMatch || summaryMatch || tagsMatch) && categoryMatch;
    });

    if (filteredData.length === 0) {
        grid.innerHTML = '<div class="no-results">没有找到匹配的笔记本</div>';
        return;
    }

    filteredData.forEach(nb => {
        const card = document.createElement('a');
        card.href = nb.url || 'https://notebooklm.google.com/';
        card.target = '_blank';
        card.className = 'card animate-in';
        card.innerHTML = `
            <div class="card-badge">${nb.sources} 来源</div>
            <div class="card-category-tag">${nb.category}</div>
            <div class="card-title">${nb.title}</div>
            <p class="card-summary">${nb.summary}</p>
            <div class="tags">
                ${nb.tags.map(tag => `<span class="tag">#${tag}</span>`).join('')}
            </div>
        `;
        grid.appendChild(card);
    });
}

// Initial render e.g.
document.addEventListener('DOMContentLoaded', () => {
    renderNotebooks();
    
    const searchInput = document.getElementById('search-input');
    const categorySelect = document.getElementById('category-select');
    const refreshBtn = document.getElementById('refresh-btn');
    
    searchInput.addEventListener('input', (e) => {
        renderNotebooks(e.target.value, categorySelect.value);
    });
    
    categorySelect.addEventListener('change', (e) => {
        renderNotebooks(searchInput.value, e.target.value);
    });

    refreshBtn.addEventListener('click', () => {
        refreshBtn.classList.add('loading');
        refreshBtn.innerHTML = '<span class="icon spin">🔄</span> 同步中...';
        
        // This is where real sync would happen
        setTimeout(() => {
            refreshBtn.classList.remove('loading');
            refreshBtn.innerHTML = '<span class="icon">🔄</span> 刷新笔记';
            alert('同步完成！已为您整理了所有笔记卡片。');
        }, 2000);
    });
});
