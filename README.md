# 画个完美的圆 - Draw Perfect Circle

一个有趣的网页应用，让用户尝试画出完美的圆形并获得评分。

## 功能特点

- **智能绘制识别**：支持鼠标和触摸屏幕绘制圆形
- **智能评分系统**：
  - 圆形完美度评分（基于半径标准差）
  - 大小适中性评分（与参考圆对比）
  - 闭合性评分（起点终点距离）
- **得分展示**：实时显示当前得分和最高分
- **历史记录**：保存所有绘制记录
- **排行榜**：展示最佳成绩的前10名
- **响应式设计**：完美兼容移动端和桌面端
- **本地存储**：数据保存在浏览器本地

## 技术栈

- **React 19** - UI 框架
- **TypeScript** - 类型安全
- **Vite 5** - 构建工具
- **Canvas API** - 绘图实现
- **LocalStorage** - 数据持久化

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 http://localhost:5173 启动

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 使用说明

1. 在画布上用鼠标或手指画一个圆形
2. 尽量让圆形接近虚线参考圆的大小
3. 确保起点和终点尽量重合
4. 松开后自动计算得分
5. 查看历史记录和排行榜

## 评分规则

总分 = 完美度得分 × 50% + 大小得分 × 30% + 闭合性得分 × 20%

- **完美度**：圆形越接近标准圆，得分越高
- **大小**：接近参考圆大小得分最高
- **闭合性**：起点终点越接近，得分越高

## 项目结构

```
src/
├── components/          # React 组件
│   ├── DrawCanvas.tsx   # 画布组件
│   ├── ScoreDisplay.tsx # 得分展示
│   ├── ScoreHistory.tsx # 历史记录
│   └── Leaderboard.tsx  # 排行榜
├── utils/               # 工具函数
│   ├── scoreCalculator.ts # 评分算法
│   └── storage.ts       # 本地存储
├── types/               # TypeScript 类型定义
├── App.tsx              # 主应用组件
├── App.css              # 应用样式
└── index.css            # 全局样式
```

## 浏览器兼容性

- Chrome (推荐)
- Firefox
- Safari
- Edge
- 移动端浏览器

## License

MIT

