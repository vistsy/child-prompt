/**
 * 儿童识字小报生成器 - 主应用逻辑
 */

// ===== 全局变量 =====
let promptBuilder = null;
let bananaClient = null;
let currentImageUrl = null;

// ===== DOM 元素 =====
const sceneInput = document.getElementById('sceneInput');
const titleInput = document.getElementById('titleInput');
const apiKeyInput = document.getElementById('apiKey');
const aspectRatioInput = document.getElementById('aspectRatio');
const resolutionInput = document.getElementById('resolution');
const generateBtn = document.getElementById('generateBtn');
const resultSection = document.getElementById('resultSection');
const statusDiv = document.getElementById('status');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const previewDiv = document.getElementById('preview');
const downloadBtn = document.getElementById('downloadBtn');
const newGenerateBtn = document.getElementById('newGenerateBtn');
const actionButtons = document.getElementById('actionButtons');

// ===== 常量配置 =====
const CONFIG = {
  STORAGE_KEY: 'banana_api_key',
  POLL_INTERVAL: 2000,
  MAX_ATTEMPTS: 60
};

// ===== 初始化函数 =====

/**
 * 初始化应用
 */
function initApp() {
  // 加载保存的 API Key
  const savedApiKey = localStorage.getItem(CONFIG.STORAGE_KEY);
  if (savedApiKey) {
    apiKeyInput.value = savedApiKey;
  }

  // 初始化 Prompt 构建器
  try {
    promptBuilder = new PromptBuilder(vocabularyData);
    initSceneSuggestions();
  } catch (error) {
    console.error('初始化词库失败:', error);
    showStatus('词库加载失败，请刷新页面重试', 'error');
  }

  // 绑定事件监听器
  bindEventListeners();
}

/**
 * 初始化场景建议列表
 */
function initSceneSuggestions() {
  const datalist = document.getElementById('sceneSuggestions');
  if (!datalist) return;

  const scenes = promptBuilder.getAvailableScenes();
  scenes.sort((a, b) => a.localeCompare(b, 'zh-CN'));

  datalist.innerHTML = '';
  scenes.forEach(scene => {
    const option = document.createElement('option');
    option.value = scene;
    datalist.appendChild(option);
  });
}

/**
 * 绑定事件监听器
 */
function bindEventListeners() {
  // 生成按钮
  generateBtn.addEventListener('click', handleGenerate);

  // 下载按钮
  downloadBtn.addEventListener('click', handleDownload);

  // 重新生成按钮
  newGenerateBtn.addEventListener('click', handleNewGenerate);

  // API Key 输入框 - 保存到本地存储
  apiKeyInput.addEventListener('change', () => {
    const key = apiKeyInput.value.trim();
    if (key) {
      localStorage.setItem(CONFIG.STORAGE_KEY, key);
    }
  });

  // 场景输入变化时 - 自动填充建议标题
  sceneInput.addEventListener('input', () => {
    const scene = sceneInput.value.trim();
    if (scene && !titleInput.value) {
      titleInput.placeholder = `例如：《快乐${scene}》、《走进${scene}》`;
    }
  });
}

// ===== 核心业务逻辑 =====

/**
 * 处理生成按钮点击
 */
async function handleGenerate() {
  const apiKey = apiKeyInput.value.trim();
  const scene = sceneInput.value.trim();
  const title = titleInput.value.trim();
  const aspectRatio = aspectRatioInput.value;
  const resolution = resolutionInput.value;

  // 表单验证
  const validationError = validateForm(apiKey, scene, title);
  if (validationError) {
    showStatus(validationError, 'error');
    return;
  }

  // 保存 API Key
  localStorage.setItem(CONFIG.STORAGE_KEY, apiKey);

  // 初始化客户端
  bananaClient = new BananaClient(apiKey);

  // 显示结果区域，禁用生成按钮
  resultSection.style.display = 'block';
  setGenerateButtonState(true);
  clearPreview();

  try {
    // 步骤1: 构建 Prompt
    showStatus('📝 正在构建绘图提示词...', 'info');
    const prompt = promptBuilder.buildPrompt(scene, title);

    // 步骤2: 创建任务
    showStatus('📤 正在提交生成任务...', 'loading');
    showProgressBar(true);

    const taskResult = await bananaClient.createTask(prompt, {
      aspectRatio: aspectRatio,
      resolution: resolution
    });

    if (taskResult.code !== 200) {
      throw new Error(taskResult.msg || '创建任务失败');
    }

    const taskId = taskResult.data.taskId;
    console.log('任务创建成功, TaskID:', taskId);

    // 步骤3: 轮询等待结果
    showStatus('⏳ 正在生成图片，请稍候...', 'loading');

    const imageUrl = await bananaClient.waitForResult(
      taskId,
      {
        onProgress: (current, total) => {
          const percent = Math.round((current / total) * 100);
          updateProgress(percent);
        }
      },
      CONFIG.MAX_ATTEMPTS,
      CONFIG.POLL_INTERVAL
    );

    // 步骤4: 显示结果
    showResult(imageUrl, scene, title);

  } catch (error) {
    console.error('生成失败:', error);
    handleError(error);
  } finally {
    showProgressBar(false);
    setGenerateButtonState(false);
  }
}

/**
 * 处理下载按钮点击
 */
async function handleDownload() {
  if (!currentImageUrl) return;

  try {
    showStatus('⬇️ 正在下载...', 'loading');

    // 获取文件名
    const filename = generateFilename();

    // 下载图片
    await downloadImage(currentImageUrl, filename);

    showStatus('✅ 下载完成！', 'success');

    // 2秒后清除状态
    setTimeout(() => {
      if (statusDiv.classList.contains('success')) {
        statusDiv.textContent = '';
        statusDiv.className = 'status';
      }
    }, 2000);

  } catch (error) {
    console.error('下载失败:', error);
    showStatus(`❌ 下载失败：${error.message}`, 'error');
  }
}

/**
 * 处理重新生成按钮
 */
function handleNewGenerate() {
  clearPreview();
  resultSection.style.display = 'none';
  titleInput.value = '';
  titleInput.focus();
}

/**
 * 显示生成结果
 */
function showResult(imageUrl, scene, title) {
  currentImageUrl = imageUrl;

  // 显示图片
  previewDiv.innerHTML = `
    <img src="${imageUrl}" alt="${scene} - ${title}" />
  `;

  // 显示操作按钮
  actionButtons.style.display = 'flex';

  // 显示成功状态
  showStatus('✅ 生成完成！', 'success');
}

/**
 * 处理错误
 */
function handleError(error) {
  let errorMessage = error.message || '未知错误';

  // 友好化错误消息
  if (errorMessage.includes('401') || errorMessage.includes('Authentication')) {
    errorMessage = 'API Key 无效，请检查后重试';
  } else if (errorMessage.includes('402')) {
    errorMessage = '账户余额不足，请充值后重试';
  } else if (errorMessage.includes('超时')) {
    errorMessage = '生成超时，请稍后重试';
  } else if (errorMessage.includes('失败')) {
    errorMessage = '图片生成失败，请重试';
  }

  showStatus(`❌ ${errorMessage}`, 'error');
}

// ===== 辅助函数 =====

/**
 * 表单验证
 */
function validateForm(apiKey, scene, title) {
  if (!apiKey) {
    return '请输入 API Key';
  }
  if (!scene) {
    return '请选择场景';
  }
  if (!title) {
    return '请输入小报标题';
  }
  return null;
}

/**
 * 显示状态消息
 */
function showStatus(message, type = 'info') {
  statusDiv.textContent = message;
  statusDiv.className = `status ${type}`;

  if (type === 'loading') {
    statusDiv.classList.add('loading-text');
  }
}

/**
 * 显示/隐藏进度条
 */
function showProgressBar(show) {
  progressBar.style.display = show ? 'block' : 'none';
  if (show) {
    updateProgress(0);
  }
}

/**
 * 更新进度条
 */
function updateProgress(percent) {
  progressFill.style.width = `${percent}%`;
}

/**
 * 设置生成按钮状态
 */
function setGenerateButtonState(disabled) {
  generateBtn.disabled = disabled;
  generateBtn.textContent = disabled ? '生成中...' : '🚀 开始生成';
}

/**
 * 清除预览区域
 */
function clearPreview() {
  previewDiv.innerHTML = '';
  actionButtons.style.display = 'none';
  currentImageUrl = null;
  statusDiv.textContent = '';
  statusDiv.className = 'status';
}

/**
 * 生成文件名
 */
function generateFilename() {
  const scene = sceneInput.value.trim() || '识字小报';
  const title = titleInput.value.trim() || '小报';
  const timestamp = new Date().toISOString().slice(0, 10);
  return `${scene}-${title}-${timestamp}.png`;
}

/**
 * 下载图片
 */
async function downloadImage(url, filename) {
  try {
    // 方法1: 直接使用 fetch 下载（支持跨域）
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`下载失败: ${response.statusText}`);
    }
    const blob = await response.blob();

    // 创建下载链接
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.style.display = 'none';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // 释放 URL 对象
    setTimeout(() => URL.revokeObjectURL(link.href), 100);

  } catch (error) {
    // 方法2: 如果 fetch 失败，尝试直接打开链接
    console.warn('fetch 下载失败，尝试直接下载:', error);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.target = '_blank';
    link.click();
  }
}

// ===== 启动应用 =====

// 页面加载完成后初始化
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
