/**
 * Banana API Client
 * 封装 Nano Banana Pro API 调用
 */
class BananaClient {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseUrl = 'https://api.kie.ai/api/v1/jobs';
  }

  /**
   * 创建生成任务
   * @param {string} prompt - 绘图提示词
   * @param {Object} options - 可选参数
   * @returns {Promise<Object>} 任务创建结果
   */
  async createTask(prompt, options = {}) {
    const requestBody = {
      model: 'nano-banana-pro',
      input: {
        prompt,
        aspect_ratio: options.aspectRatio || '3:4',
        resolution: options.resolution || '2K',
        output_format: options.outputFormat || 'png',
        image_input: []
      }
    };

    // 如果提供了回调URL，添加到请求中
    if (options.callBackUrl) {
      requestBody.callBackUrl = options.callBackUrl;
    }

    const response = await fetch(`${this.baseUrl}/createTask`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.msg || `HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * 查询任务状态
   * @param {string} taskId - 任务ID
   * @returns {Promise<Object>} 任务状态信息
   */
  async getTaskStatus(taskId) {
    const response = await fetch(
      `${this.baseUrl}/recordInfo?taskId=${encodeURIComponent(taskId)}`,
      {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`
        }
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.msg || `HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * 轮询等待任务完成
   * @param {string} taskId - 任务ID
   * @param {Object} callbacks - 回调函数
   * @param {number} maxAttempts - 最大尝试次数
   * @param {number} interval - 轮询间隔(毫秒)
   * @returns {Promise<string>} 图片URL
   */
  async waitForResult(taskId, callbacks = {}, maxAttempts = 60, interval = 2000) {
    const { onProgress, onWaiting } = callbacks;

    for (let i = 0; i < maxAttempts; i++) {
      try {
        const result = await this.getTaskStatus(taskId);

        if (result.code !== 200) {
          throw new Error(result.msg || '查询任务状态失败');
        }

        const { state, resultJson, failMsg } = result.data;

        // 任务成功
        if (state === 'success') {
          const parsedResult = JSON.parse(resultJson);
          const urls = parsedResult.resultUrls || [];
          if (urls.length === 0) {
            throw new Error('生成结果中没有图片URL');
          }
          return urls[0];
        }

        // 任务失败
        if (state === 'fail') {
          throw new Error(failMsg || '图片生成失败');
        }

        // 任务处理中，更新进度
        if (onProgress) {
          onProgress(i + 1, maxAttempts);
        }

        // 等待后继续轮询
        await new Promise(resolve => setTimeout(resolve, interval));

      } catch (error) {
        // 网络错误，继续重试
        if (i === maxAttempts - 1) {
          throw error;
        }
        await new Promise(resolve => setTimeout(resolve, interval));
      }
    }

    throw new Error('任务超时，请稍后重试');
  }

  /**
   * 验证 API Key 是否有效
   * @returns {Promise<boolean>}
   */
  async validateApiKey() {
    try {
      // 发送一个简单的测试请求
      const result = await this.createTask('test', { aspectRatio: '1:1', resolution: '1K' });
      // 即使创建失败，如果返回了正确的响应结构，说明API Key有效
      return result.code !== undefined;
    } catch (error) {
      if (error.message.includes('401') || error.message.includes('Authentication')) {
        return false;
      }
      // 其他错误（如余额不足）说明Key是有效的
      return true;
    }
  }
}

// 导出为全局变量（供非模块化环境使用）
if (typeof window !== 'undefined') {
  window.BananaClient = BananaClient;
}
