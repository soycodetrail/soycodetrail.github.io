// 自定义 helper：纯文本摘要、阅读时长、主分类提取
function stripHtml(html) {
  if (!html) return '';
  return String(html)
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x2F;|&x2F;/gi, '/')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/[#*>`_~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

hexo.extend.helper.register('auto_excerpt', function (content, len) {
  len = len || 120;
  const text = stripHtml(content);
  return text.length > len ? text.slice(0, len) + '…' : text;
});

hexo.extend.helper.register('reading_time', function (content) {
  const text = stripHtml(content);
  const cjk = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
  const words = text.replace(/[\u4e00-\u9fa5]/g, ' ').trim().split(/\s+/).filter(Boolean).length;
  const total = cjk + words;
  const mins = Math.max(1, Math.round(total / 350));
  return mins + ' 分钟阅读';
});

hexo.extend.helper.register('first_category', function (post) {
  if (!post || !post.categories || !post.categories.length) return null;
  const arr = typeof post.categories.toArray === 'function' ? post.categories.toArray() : post.categories;
  return arr[0] || null;
});
