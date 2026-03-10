/**
 * Prompt Builder
 * 根据场景和标题构建 Banana Pro API 的绘图提示词
 */
class PromptBuilder {
  constructor(vocabulary) {
    this.vocabulary = vocabulary;
  }

  /**
   * 构建完整的绘图提示词
   * @param {string} scene - 场景名称
   * @param {string} title - 小报标题
   * @returns {string} 完整的提示词
   */
  buildPrompt(scene, title) {
    const sceneData = this.vocabulary.scenes[scene];

    // 如果场景不在词库中，使用通用模板（让 AI 自动生成词汇）
    if (!sceneData) {
      return this.buildGenericPrompt(scene, title);
    }

    // 格式化各类词汇
    const coreItems = this.formatItems(sceneData.categories.core || []);
    const commonItems = this.formatItems(sceneData.categories.items || []);
    const envItems = this.formatItems(sceneData.categories.environment || []);

    // 获取场景特定的人物提示
    const characterHint = sceneData.characterHint || '与场景匹配的卡通人物';

    // 构建完整提示词
    return `请生成一张儿童识字小报《${scene}》，竖版 3:4，学习小报版式，适合 5–9 岁孩子认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《${title}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 ${scene} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「${scene}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1. **核心区域 A（主要对象）**：表现 ${scene} 的核心活动。
2. **核心区域 B（配套设施）**：展示相关的工具或物品。
3. **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（${characterHint}）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

**1. 核心角色与设施：**
${coreItems}

**2. 常见物品/工具：**
${commonItems}

**3. 环境与装饰：**
${envItems}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;
  }

  /**
   * 格式化词汇列表为字符串
   * @param {Array} items - 词汇数组
   * @returns {string} 格式化后的字符串
   */
  formatItems(items) {
    if (!items || items.length === 0) {
      return '（暂无）';
    }
    return items.map(item => `${item.pinyin} ${item.chinese}`).join('，');
  }

  /**
   * 获取所有可用的场景列表
   * @returns {Array<string>} 场景名称数组
   */
  getAvailableScenes() {
    return Object.keys(this.vocabulary.scenes);
  }

  /**
   * 获取场景的详细信息
   * @param {string} scene - 场景名称
   * @returns {Object|null>} 场景数据
   */
  getSceneInfo(scene) {
    return this.vocabulary.scenes[scene] || null;
  }

  /**
   * 获取场景的所有词汇
   * @param {string} scene - 场景名称
   * @returns {Array} 所有词汇的扁平数组
   */
  getSceneVocabulary(scene) {
    const sceneData = this.vocabulary.scenes[scene];
    if (!sceneData) return [];

    const allItems = [];
    for (const category of Object.values(sceneData.categories)) {
      allItems.push(...category);
    }
    return allItems;
  }

  /**
   * 构建通用场景提示词（用于不在词库中的场景）
   * @param {string} scene - 场景名称
   * @param {string} title - 小报标题
   * @returns {string} 完整的提示词
   */
  buildGenericPrompt(scene, title) {
    return `请生成一张儿童识字小报《${scene}》，竖版 3:4，学习小报版式，适合 5–9 岁孩子认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《${title}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 ${scene} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「${scene}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1. **核心区域 A（主要对象）**：表现 ${scene} 的核心活动。
2. **核心区域 B（配套设施）**：展示相关的工具或物品。
3. **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（与 ${scene} 场景匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、物体与识字要求

请根据「${scene}」场景的特点，自动绘制该场景中常见的、适合5-9岁儿童认识的15-20个物体。

**物体分类建议：**
1. **核心角色与设施**：3-5个该场景的主要人物、设施或标志性物体
2. **常见物品/工具**：5-8个该场景中常见的物品或工具
3. **环境与装饰**：3-5个环境特征元素

**识字标注规则：**
对画面中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 四、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;
  }

  /**
   * 使用自定义词汇构建提示词
   * @param {string} scene - 场景名称
   * @param {string} title - 小报标题
   * @param {Object} customVocabulary - 自定义词汇 { core: [], items: [], environment: [] }
   * @returns {string} 完整的提示词
   */
  buildPromptWithCustomVocabulary(scene, title, customVocabulary) {
    const coreItems = this.formatItems(customVocabulary.core || []);
    const commonItems = this.formatItems(customVocabulary.items || []);
    const envItems = this.formatItems(customVocabulary.environment || []);

    return `请生成一张儿童识字小报《${scene}》，竖版 3:4，学习小报版式，适合 5–9 岁孩子认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《${title}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 ${scene} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「${scene}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1. **核心区域 A（主要对象）**：表现 ${scene} 的核心活动。
2. **核心区域 B（配套设施）**：展示相关的工具或物品。
3. **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（与 ${scene} 场景匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

**1. 核心角色与设施：**
${coreItems}

**2. 常见物品/工具：**
${commonItems}

**3. 环境与装饰：**
${envItems}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;
  }
}

// 导出为全局变量（供非模块化环境使用）
if (typeof window !== 'undefined') {
  window.PromptBuilder = PromptBuilder;
}
