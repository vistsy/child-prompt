# 儿童识字小报生成器

一个纯前端的儿童识字小报生成 Web 应用，用户输入主题和标题后，系统自动调用 Nano Banana Pro API 生成识字小报图片。

## 功能特点

- 🎨 **纯前端实现**：无需后端，可直接部署到静态托管平台
- 📚 **丰富词库**：内置10个常见场景，每个场景15-20个词汇
- 🖼️ **自定义配置**：支持多种图片比例和分辨率选择
- 💾 **本地存储**：API Key 本地保存，安全可靠
- 📱 **响应式设计**：支持手机、平板、电脑访问

## 在线体验

访问 [GitHub Pages](https://yourusername.github.io/names-pictures/) 体验

## 快速开始

### 本地运行

1. 克隆仓库
```bash
git clone https://github.com/yourusername/names-pictures.git
cd names-pictures
```

2. 直接打开 `index.html` 文件，或使用本地服务器
```bash
# 使用 Python
python -m http.server 8000

# 使用 Node.js (npx)
npx serve

# 使用 PHP
php -S localhost:8000
```

3. 浏览器访问 `http://localhost:8000`

### 部署到 GitHub Pages

1. 推送代码到 GitHub 仓库
2. 在仓库设置中启用 Pages：Settings → Pages → Source 选择 main 分支
3. 几分钟后访问 `https://yourusername.github.io/names-pictures/`

### 部署到 Vercel

1. 访问 [Vercel](https://vercel.com)
2. 点击 "New Project"
3. 导入 GitHub 仓库
4. 自动检测静态站点，一键部署

## 使用说明

1. **获取 API Key**
   - 访问 [https://kie.ai/api-key](https://kie.ai/api-key) 获取 Banana API Key

2. **选择场景**
   - 从下拉菜单选择场景（超市、医院、公园、学校等）

3. **输入标题**
   - 输入小报标题，如《走进超市》

4. **配置选项**（可选）
   - 图片比例：3:4（默认）、1:1、9:16、4:3
   - 分辨率：2K（默认）、1K、4K

5. **生成图片**
   - 点击"开始生成"按钮
   - 等待30-60秒
   - 预览并下载图片

## 项目结构

```
names-pictures/
├── index.html              # 主页面
├── styles.css              # 样式文件
├── app.js                  # 主应用逻辑
├── lib/
│   ├── prompt-builder.js   # Prompt 构建器
│   └── api-client.js       # Banana API 客户端
├── data/
│   └── vocabulary.json     # 预置词库
├── pramat.md               # Prompt 模板参考
├── ai-docs/
│   └── api-banana.md       # Banana API 文档
└── README.md               # 使用说明
```

## 内置场景

| 场景 | 核心词汇数量 |
|------|-------------|
| 超市 | 20个 |
| 医院 | 18个 |
| 公园 | 18个 |
| 学校 | 17个 |
| 动物园 | 18个 |
| 交通 | 17个 |
| 家庭 | 16个 |
| 餐厅 | 16个 |
| 图书馆 | 15个 |
| 水果店 | 17个 |

## API 文档

本项目使用 [Nano Banana Pro API](https://kie.ai/) 生成图片。

- 创建任务：`POST https://api.kie.ai/api/v1/jobs/createTask`
- 查询状态：`GET https://api.kie.ai/api/v1/jobs/recordInfo?taskId={taskId}`

详细文档请参考 `ai-docs/api-banana.md`

## 开发说明

### 添加新场景

编辑 `data/vocabulary.json` 文件，添加新场景：

```json
{
  "scenes": {
    "新场景名称": {
      "name": "新场景名称",
      "characterHint": "角色描述",
      "categories": {
        "core": [
          {"pinyin": "pīn yīn", "chinese": "中文"}
        ],
        "items": [],
        "environment": []
      }
    }
  }
}
```

### 自定义样式

修改 `styles.css` 文件中的 CSS 变量：

```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #10b981;
  /* ... */
}
```

## 常见问题

**Q: 生成需要多长时间？**
A: 通常30-60秒，具体取决于服务器负载。

**Q: API Key 安全吗？**
A: API Key 仅保存在浏览器本地存储中，不会上传到任何服务器。

**Q: 可以免费使用吗？**
A: 需要在 [kie.ai](https://kie.ai) 注册账号并获取 API Key，具体费用请参考官方定价。

**Q: 生成的图片可以商用吗？**
A: 请参考 Banana Pro API 的使用条款。

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

## 联系方式

- GitHub Issues: [提交问题](https://github.com/yourusername/names-pictures/issues)
