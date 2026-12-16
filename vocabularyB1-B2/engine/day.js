/* CELPIP CLB 7 每日词汇 · 页面引擎（由 Day 3 页面拆分而来）
 * 内容在 data/dayNN.js：DAY_META、VOCAB_DATA、PASSAGE_TITLE、PASSAGE_TITLE_ZH、PASSAGE_DATA、READING_QUIZ
 * 本文件只负责页面结构和功能。 */
(function () {
  var M = window.DAY_META;
  var esc = function (t) { return String(t).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); };
  var html = "\n\n  <!-- 顶部吸顶导航栏 -->\n  <header class=\"bg-white/95 backdrop-blur border-b border-slate-200 sticky top-0 z-30 shadow-sm\">\n    <div class=\"max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-3\">\n      <!-- 标题与进度统计 -->\n      <div class=\"flex flex-col md:flex-row md:items-center md:justify-between gap-3\">\n        <div>\n          <div class=\"flex flex-wrap items-center gap-2\">\n            <span class=\"px-2.5 py-0.5 text-xs font-bold rounded-full bg-blue-900 text-white tracking-wide\">CELPIP CLB 7</span>\n            <span class=\"px-2.5 py-0.5 text-xs font-semibold rounded-full bg-blue-50 text-blue-800 border border-blue-200\">Day {{D}} · 完整版</span>\n          </div>\n          <h1 class=\"text-lg sm:text-2xl font-extrabold text-slate-900 mt-1.5 tracking-tight\">\n            CELPIP CLB 7 每日词汇 · Day {{D}}\n          </h1>\n          <p class=\"text-xs sm:text-sm text-slate-500 mt-0.5\">\n            {{SUBTITLE}}\n          </p>\n        </div>\n\n        <!-- 掌握进度 & 造句进度 -->\n        <div class=\"bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 min-w-[240px]\">\n          <div class=\"flex items-center justify-between text-xs font-medium text-slate-600 mb-1.5\">\n            <span>掌握进度 <strong id=\"stat-mastered\" class=\"text-emerald-600 text-sm\">0</strong> / {{N}}</span>\n            <span class=\"text-slate-300\">|</span>\n            <span>造句进度 <strong id=\"stat-sentences\" class=\"text-blue-700 text-sm\">0</strong> / {{N}}</span>\n          </div>\n          <div class=\"w-full bg-slate-200 rounded-full h-2 overflow-hidden\">\n            <div id=\"progress-bar\" class=\"bg-emerald-600 h-2 rounded-full transition-all duration-300\" style=\"width: 0%\"></div>\n          </div>\n        </div>\n      </div>\n\n      <!-- 音频工具栏 -->\n      <div class=\"mt-3.5 pt-3 border-t border-slate-100 flex flex-col gap-2.5\">\n        <div class=\"flex flex-wrap items-center justify-between gap-2.5\">\n          <div class=\"flex flex-wrap items-center gap-2 sm:gap-2.5\">\n            <!-- 音频引擎切换 -->\n            <div class=\"inline-flex rounded-lg bg-slate-100 p-0.5 border border-slate-200\" role=\"group\" aria-label=\"音频引擎\">\n              <button type=\"button\" data-engine=\"auto\" class=\"engine-btn px-2.5 py-1 text-xs font-semibold rounded-md bg-white text-blue-800 shadow-sm transition\">自动/系统语音</button>\n              <button type=\"button\" data-engine=\"online\" class=\"engine-btn px-2.5 py-1 text-xs font-semibold rounded-md text-slate-600 hover:text-slate-900 transition\">在线美音(兜底)</button>\n            </div>\n\n            <!-- 语速选择 -->\n            <div class=\"inline-flex rounded-lg bg-slate-100 p-0.5 border border-slate-200\" role=\"group\" aria-label=\"语速调节\">\n              <button type=\"button\" data-rate=\"0.75\" class=\"rate-btn px-2.5 py-1 text-xs font-semibold rounded-md text-slate-600 hover:text-slate-900 transition\">0.75x</button>\n              <button type=\"button\" data-rate=\"1\" class=\"rate-btn px-2.5 py-1 text-xs font-semibold rounded-md bg-white text-blue-800 shadow-sm transition\">1.0x</button>\n              <button type=\"button\" data-rate=\"1.15\" class=\"rate-btn px-2.5 py-1 text-xs font-semibold rounded-md text-slate-600 hover:text-slate-900 transition\">1.15x</button>\n            </div>\n\n            <!-- 声音测试按钮 -->\n            <button id=\"btn-test-audio\" type=\"button\" class=\"inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-slate-700 hover:text-blue-800 text-xs font-semibold transition\">\n              <span>🔊</span>\n              <span>声音测试</span>\n            </button>\n          </div>\n\n          <!-- 右侧核心动作：全部连播 & 导出 MP4 / MP3 -->\n          <div class=\"flex flex-wrap items-center gap-2\">\n            <button id=\"btn-play-all\" type=\"button\" class=\"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-900 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold shadow-sm transition\">\n              <span id=\"play-all-icon\">🎧</span>\n              <span id=\"play-all-label\">全部连播（磨耳朵）</span>\n            </button>\n            <button id=\"btn-open-export\" type=\"button\" class=\"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition\">\n              <span>🎬</span>\n              <span>导出 MP4 / MP3</span>\n            </button>\n          </div>\n        </div>\n\n        <!-- 英文/中文系统语音选择器 -->\n        <div class=\"flex flex-wrap items-center gap-2 sm:gap-4 text-xs\">\n          <div class=\"flex items-center gap-1.5\">\n            <label for=\"voice-en-select\" class=\"font-semibold text-slate-500 whitespace-nowrap\">英文音色:</label>\n            <select id=\"voice-en-select\" class=\"bg-slate-50 border border-slate-300 rounded-lg px-2 py-1 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600 max-w-[175px] sm:max-w-[210px]\">\n              <option value=\"\">正在加载英文语音...</option>\n            </select>\n          </div>\n          <div class=\"flex items-center gap-1.5\">\n            <label for=\"voice-zh-select\" class=\"font-semibold text-slate-500 whitespace-nowrap\">中文音色:</label>\n            <select id=\"voice-zh-select\" class=\"bg-slate-50 border border-slate-300 rounded-lg px-2 py-1 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600 max-w-[175px] sm:max-w-[210px]\">\n              <option value=\"\">正在加载中文语音...</option>\n            </select>\n          </div>\n          <div class=\"flex items-center gap-1.5\">\n            <label for=\"play-word-repeat\" class=\"font-semibold text-slate-500 whitespace-nowrap\">连播单词:</label>\n            <select id=\"play-word-repeat\" class=\"bg-slate-50 border border-slate-300 rounded-lg px-2 py-1 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600\">\n              <option value=\"2\" selected>读 2 遍</option>\n              <option value=\"1\">读 1 遍</option>\n            </select>\n          </div>\n        </div>\n      </div>\n\n      <!-- 主导航标签页 -->\n      <nav class=\"mt-3.5 flex gap-2 border-b border-slate-100 -mb-3 overflow-x-auto no-scrollbar\" aria-label=\"功能切换\">\n        <button type=\"button\" data-tab=\"learn\" class=\"tab-btn px-4 py-2.5 text-sm font-bold border-b-2 border-blue-700 text-blue-900 whitespace-nowrap transition\">\n          📖 词汇学习 ({{N}} 词)\n        </button>\n        <button type=\"button\" data-tab=\"passage\" class=\"tab-btn px-4 py-2.5 text-sm font-medium border-b-2 border-transparent text-slate-500 hover:text-slate-800 whitespace-nowrap transition\">\n          📰 场景短文精读 ({{S}} 句)\n        </button>\n        <button type=\"button\" data-tab=\"quiz\" class=\"tab-btn px-4 py-2.5 text-sm font-medium border-b-2 border-transparent text-slate-500 hover:text-slate-800 whitespace-nowrap transition\">\n          🎧 听力盲测\n        </button>\n        <button type=\"button\" data-tab=\"sentences\" class=\"tab-btn px-4 py-2.5 text-sm font-medium border-b-2 border-transparent text-slate-500 hover:text-slate-800 whitespace-nowrap transition\">\n          ✍️ 我的造句汇总 (<span id=\"tab-sent-count\">0</span>)\n        </button>\n      </nav>\n    </div>\n  </header>\n\n  <!-- 主内容区 -->\n  <main class=\"max-w-5xl mx-auto px-4 sm:px-6 mt-6\">\n\n    <!-- ==================== 视图 1：词汇学习 ==================== -->\n    <section id=\"view-learn\" class=\"space-y-5\">\n      <!-- 筛选栏与全局盲听开关 -->\n      <div class=\"flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm\">\n        <div class=\"flex flex-wrap items-center gap-2\">\n          <button type=\"button\" data-filter=\"all\" class=\"filter-btn px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-blue-900 text-white transition\">\n            全部 ({{N}})\n          </button>\n          <button type=\"button\" data-filter=\"pending\" class=\"filter-btn px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 transition\">\n            待掌握 (<span id=\"count-pending\">{{N}}</span>)\n          </button>\n          <button type=\"button\" data-filter=\"mastered\" class=\"filter-btn px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 transition\">\n            已掌握 (<span id=\"count-mastered\">0</span>)\n          </button>\n        </div>\n\n        <button id=\"btn-toggle-all-blind\" type=\"button\" class=\"inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-medium transition\">\n          <span>👁️</span>\n          <span id=\"toggle-all-blind-text\">全部显示盲听例句</span>\n        </button>\n      </div>\n\n      <!-- 词汇卡片列表 -->\n      <div id=\"cards-container\" class=\"space-y-5\"></div>\n    </section>\n\n    <!-- ==================== 视图 2：场景短文精读 ({{S}} 句) ==================== -->\n    <section id=\"view-passage\" class=\"hidden space-y-5\">\n      <div class=\"bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6\">\n        <div class=\"flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100\">\n          <div>\n            <div class=\"flex flex-wrap items-center gap-2\">\n              <span class=\"px-2.5 py-0.5 text-xs font-bold rounded-full bg-indigo-900 text-white\">CELPIP 实战短文</span>\n              <span class=\"px-2.5 py-0.5 text-xs font-semibold rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200\">全 {{N}} 词串联 · {{S}} 句精读</span>\n            </div>\n            <h2 class=\"text-xl sm:text-2xl font-extrabold text-slate-900 mt-1.5\">\n              {{PT}}\n            </h2>\n            <p class=\"text-xs sm:text-sm text-slate-500 mt-0.5\">\n              {{PTZ}} · 点击高亮词汇查看释义与音标，或点击单句/全文带读\n            </p>\n          </div>\n\n          <div class=\"flex flex-wrap items-center gap-2\">\n            <button id=\"btn-passage-read-en\" type=\"button\" class=\"inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold shadow-sm transition\">\n              <span id=\"passage-en-icon\">🎧</span>\n              <span id=\"passage-en-label\">全文带读 (纯英文)</span>\n            </button>\n            <button id=\"btn-passage-read-bi\" type=\"button\" class=\"inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition\">\n              <span id=\"passage-bi-icon\">🌐</span>\n              <span id=\"passage-bi-label\">双语精读带读 (英→中→英)</span>\n            </button>\n            <button id=\"btn-passage-toggle-zh\" type=\"button\" class=\"inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs sm:text-sm font-medium transition\">\n              <span>👁️</span>\n              <span id=\"passage-toggle-zh-text\">隐藏全篇译文</span>\n            </button>\n            <button id=\"btn-passage-export\" type=\"button\" class=\"inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition\">\n              <span>🎬</span>\n              <span>导出文章带读 (MP4 / MP3)</span>\n            </button>\n          </div>\n        </div>\n\n        <!-- 点击高亮词汇后的快捷卡片 -->\n        <div id=\"passage-word-quickcard\" class=\"hidden mt-4 bg-blue-50/80 border border-blue-200 rounded-xl p-4\"></div>\n\n        <!-- {{S}} 句短文逐句带读列表 -->\n        <div id=\"passage-list\" class=\"mt-4 space-y-3\"></div>\n      </div>\n\n      <!-- CELPIP 阅读理解 3 题检验 -->\n      <div class=\"bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6\">\n        <div class=\"flex items-center justify-between pb-3 border-b border-slate-100\">\n          <div>\n            <h3 class=\"text-base sm:text-lg font-bold text-slate-900\">📝 CELPIP 阅读理解检验（3 题）</h3>\n            <p class=\"text-xs text-slate-500 mt-0.5\">检验对短文细节与核心词汇语境的准确理解</p>\n          </div>\n          <span id=\"rq-score-badge\" class=\"px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold\">\n            已答对 0 / 3 题\n          </span>\n        </div>\n        <div id=\"rq-container\" class=\"mt-4 space-y-4\"></div>\n      </div>\n    </section>\n\n    <!-- ==================== 视图 3：听力盲测 ==================== -->\n    <section id=\"view-quiz\" class=\"hidden\">\n      <div class=\"bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-8 max-w-2xl mx-auto\">\n        <!-- 顶部标题与模式切换 -->\n        <div class=\"flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100\">\n          <div>\n            <h2 class=\"text-lg font-bold text-slate-900\">🎧 听力盲测</h2>\n            <p class=\"text-xs text-slate-500 mt-0.5\">检验听音辨词能力，支持错题专项重测</p>\n          </div>\n          <div class=\"inline-flex rounded-lg bg-slate-100 p-0.5 border border-slate-200 self-start\">\n            <button type=\"button\" data-qmode=\"word2def\" class=\"qmode-btn px-3 py-1.5 text-xs font-semibold rounded-md bg-white text-blue-800 shadow-sm transition\">听单词选释义</button>\n            <button type=\"button\" data-qmode=\"ex2word\" class=\"qmode-btn px-3 py-1.5 text-xs font-medium rounded-md text-slate-600 hover:text-slate-900 transition\">听例句选单词</button>\n          </div>\n        </div>\n\n        <!-- 初始开始界面 -->\n        <div id=\"quiz-start-screen\" class=\"py-10 text-center\">\n          <div class=\"w-16 h-16 mx-auto rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center text-3xl mb-4\">🎧</div>\n          <h3 class=\"text-lg font-bold text-slate-900\">准备好测试今天的 {{N}} 个词汇了吗？</h3>\n          <p class=\"text-sm text-slate-500 mt-1.5 max-w-md mx-auto\">\n            点击下方开始按钮后，题目将随机打乱并自动播放音频。你也可以随时切换上方的测试模式和语速。\n          </p>\n          <button id=\"btn-quiz-start\" type=\"button\" class=\"mt-6 px-7 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-semibold text-sm shadow-md transition\">\n            ▶ 开始测试 ({{N}} 题)\n          </button>\n        </div>\n\n        <!-- 测试进行区 -->\n        <div id=\"quiz-active-screen\" class=\"hidden mt-5\">\n          <div class=\"flex items-center justify-between text-xs font-semibold text-slate-500 mb-4\">\n            <span id=\"quiz-progress-label\">第 <strong id=\"quiz-num\" class=\"text-blue-700 text-sm\">1</strong> / <span id=\"quiz-total\">{{N}}</span> 题</span>\n            <span>当前得分：<strong id=\"quiz-score\" class=\"text-emerald-600 text-sm\">0</strong></span>\n          </div>\n\n          <!-- 音频播放区 -->\n          <div class=\"bg-blue-50/70 border border-blue-100 rounded-2xl p-6 text-center\">\n            <button id=\"btn-quiz-replay\" type=\"button\" class=\"inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-base shadow-sm transition\">\n              <span class=\"text-xl\">🔊</span>\n              <span>再听一遍</span>\n            </button>\n            <p id=\"quiz-mode-hint\" class=\"text-xs text-blue-800/75 mt-2.5\">请仔细听音频，选出对应的中文释义</p>\n          </div>\n\n          <!-- 选项区 -->\n          <div id=\"quiz-options\" class=\"grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5\"></div>\n\n          <!-- 答题反馈区 -->\n          <div id=\"quiz-feedback\" class=\"hidden mt-5 p-4 rounded-xl border text-sm\"></div>\n\n          <!-- 下一题按钮 -->\n          <div class=\"mt-5 flex justify-end\">\n            <button id=\"btn-quiz-next\" type=\"button\" class=\"hidden px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition\">\n              下一题 →\n            </button>\n          </div>\n        </div>\n\n        <!-- 测试结果界面 -->\n        <div id=\"quiz-result-screen\" class=\"hidden py-6\">\n          <div class=\"text-center\">\n            <div class=\"text-4xl mb-2\">🎉</div>\n            <h3 class=\"text-xl font-bold text-slate-900\">本轮听力盲测完成！</h3>\n            <p class=\"text-slate-600 mt-2\">\n              最终得分：<strong id=\"quiz-final-score\" class=\"text-2xl text-blue-800\">0</strong> / <span id=\"quiz-final-total\">{{N}}</span>\n            </p>\n            <p id=\"quiz-final-comment\" class=\"text-sm text-slate-500 mt-1\"></p>\n          </div>\n\n          <!-- 错题列表 -->\n          <div id=\"quiz-missed-box\" class=\"hidden mt-6 bg-amber-50/70 border border-amber-200 rounded-xl p-4\">\n            <h4 class=\"text-sm font-bold text-amber-900 mb-2.5\">📌 本轮错题（建议重点复习）</h4>\n            <div id=\"quiz-missed-list\" class=\"space-y-2 text-sm\"></div>\n          </div>\n\n          <!-- 操作按钮 -->\n          <div class=\"mt-6 flex flex-wrap items-center justify-center gap-3\">\n            <button id=\"btn-quiz-retry-missed\" type=\"button\" class=\"hidden px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold shadow-sm transition\">\n              🎯 只重测错题 (<span id=\"missed-count\">0</span>)\n            </button>\n            <button id=\"btn-quiz-restart\" type=\"button\" class=\"px-5 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold shadow-sm transition\">\n              🔄 重新开始 (全部 {{N}} 题)\n            </button>\n          </div>\n        </div>\n      </div>\n    </section>\n\n    <!-- ==================== 视图 4：我的造句汇总 ==================== -->\n    <section id=\"view-sentences\" class=\"hidden\">\n      <div class=\"bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6\">\n        <div class=\"flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100\">\n          <div>\n            <h2 class=\"text-lg font-bold text-slate-900\">✍️ 我的造句汇总 ({{N}} 词)</h2>\n            <p class=\"text-xs text-slate-500 mt-0.5\">一键复制全部造句，直接发给老师或 AI 批改语法与地道表达</p>\n          </div>\n          <div class=\"flex flex-wrap items-center gap-2\">\n            <button id=\"btn-copy-sentences\" type=\"button\" class=\"inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold shadow-sm transition\">\n              <span>📋</span>\n              <span>一键复制全部造句</span>\n            </button>\n            <button id=\"btn-open-reset\" type=\"button\" class=\"inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-600 text-xs font-medium transition\">\n              <span>🗑️</span>\n              <span>清空进度</span>\n            </button>\n          </div>\n        </div>\n\n        <div id=\"sentences-list\" class=\"mt-4 divide-y divide-slate-100\"></div>\n      </div>\n    </section>\n\n  </main>\n\n  <!-- 底部同步朗读字幕提词器（固定底部栏） -->\n  <div id=\"sync-teleprompter\" class=\"fixed bottom-0 inset-x-0 z-40 transform translate-y-full opacity-0 pointer-events-none transition-all duration-300\">\n    <div class=\"max-w-4xl mx-auto px-3 sm:px-6 pb-3\">\n      <div class=\"bg-slate-900/95 backdrop-blur-md text-white rounded-2xl border border-slate-700/80 shadow-2xl p-3.5 sm:p-4\">\n        <div class=\"flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800\">\n          <div class=\"flex items-center gap-2 min-w-0\">\n            <span class=\"relative flex h-2.5 w-2.5 shrink-0\">\n              <span id=\"tp-pulse-dot\" class=\"animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75\"></span>\n              <span id=\"tp-solid-dot\" class=\"relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500\"></span>\n            </span>\n            <span id=\"tp-word-badge\" class=\"px-2 py-0.5 text-xs font-bold rounded bg-blue-600 text-white shrink-0\">#01</span>\n            <span id=\"tp-word-title\" class=\"font-extrabold text-sm sm:text-base text-white truncate\">bond</span>\n            <span id=\"tp-word-ipa\" class=\"text-xs ipa-text text-slate-400 hidden sm:inline\">/bɑːnd/</span>\n            <span id=\"tp-step-pill\" class=\"px-2 py-0.5 text-[11px] font-semibold rounded-full bg-slate-800 text-blue-300 border border-slate-700 shrink-0\">\n              准备播放\n            </span>\n          </div>\n\n          <div class=\"flex items-center gap-1.5 shrink-0\">\n            <button id=\"btn-tp-blind\" type=\"button\" class=\"px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition\">\n              👁️ 隐藏字幕(盲听)\n            </button>\n            <button id=\"btn-tp-replay\" type=\"button\" class=\"px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition\">\n              🔁 重读\n            </button>\n            <button id=\"btn-tp-stop\" type=\"button\" class=\"px-2.5 py-1 rounded-lg bg-rose-600/90 hover:bg-rose-600 text-white text-xs font-semibold transition\">\n              ⏹ 停止\n            </button>\n            <button id=\"btn-tp-close\" type=\"button\" class=\"px-2.5 py-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white text-xs font-bold transition\" title=\"收起提词器\">\n              ✕ 收起\n            </button>\n          </div>\n        </div>\n\n        <div id=\"tp-body\" class=\"pt-2.5 space-y-1\">\n          <div id=\"tp-primary-text\" class=\"text-sm sm:text-lg font-semibold leading-relaxed text-white\"></div>\n          <div id=\"tp-secondary-text\" class=\"text-xs sm:text-sm text-slate-400\"></div>\n        </div>\n      </div>\n    </div>\n  </div>\n\n  <!-- 自定义清空进度确认弹窗 -->\n  <div id=\"reset-modal\" class=\"hidden fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4\">\n    <div class=\"bg-white rounded-2xl border border-slate-200 shadow-xl max-w-sm w-full p-6\">\n      <h3 class=\"text-lg font-bold text-slate-900\">确认清空 Day {{D}} 全部进度？</h3>\n      <p class=\"text-sm text-slate-600 mt-2 leading-relaxed\">\n        此操作将重置这 {{N}} 个单词的「已掌握」标记以及你写下的所有造句，且无法恢复。\n      </p>\n      <div class=\"mt-6 flex items-center justify-end gap-2.5\">\n        <button id=\"btn-cancel-reset\" type=\"button\" class=\"px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium transition\">\n          取消\n        </button>\n        <button id=\"btn-confirm-reset\" type=\"button\" class=\"px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold transition\">\n          确认清空\n        </button>\n      </div>\n    </div>\n  </div>\n\n  <!-- 导出同步 MP4 视频与 MP3 音频弹窗 -->\n  <div id=\"export-modal\" class=\"hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto\">\n    <div class=\"bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-3xl w-full my-auto overflow-hidden\">\n      <!-- 弹窗头部 -->\n      <div class=\"px-5 sm:px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between\">\n        <div>\n          <h3 class=\"text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2\">\n            <span>🎬</span> 导出同步带读视频 (MP4) 与音频 (MP3)\n          </h3>\n          <p class=\"text-xs text-slate-500 mt-0.5\">\n            支持 <strong>{{N}} 词四步精讲</strong>、<strong>场景短文双语/纯英文带读</strong>及<strong>完整课程合集</strong>，音画逐词同步\n          </p>\n        </div>\n        <button id=\"btn-close-export\" type=\"button\" class=\"w-8 h-8 rounded-lg hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center font-bold transition\">✕</button>\n      </div>\n\n      <div class=\"p-5 sm:p-6 space-y-4 max-h-[85vh] overflow-y-auto\">\n        <!-- 1280x720 实时高清幻灯片预览画布 -->\n        <div class=\"bg-slate-900 rounded-xl p-2 border border-slate-300 shadow-inner\">\n          <div class=\"relative w-full aspect-video rounded-lg overflow-hidden bg-slate-950\">\n            <canvas id=\"export-canvas\" width=\"1280\" height=\"720\" class=\"w-full h-full block\"></canvas>\n          </div>\n          <div class=\"mt-2 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-300\">\n            <span>分辨率：1280×720 (16:9 HD 同步字幕画布 · 音标防乱码字体)</span>\n            <button id=\"btn-preview-video\" type=\"button\" class=\"inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition\">\n              <span id=\"preview-video-icon\">👁️</span>\n              <span id=\"preview-video-text\">预览同步画面</span>\n            </button>\n          </div>\n        </div>\n\n        <!-- 导出内容模式与参数配置 -->\n        <div class=\"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs\">\n          <div class=\"sm:col-span-2 lg:col-span-2\">\n            <label for=\"exp-mode\" class=\"block font-semibold text-slate-600 mb-1\">导出内容与带读模式</label>\n            <select id=\"exp-mode\" class=\"w-full rounded-lg border border-blue-300 bg-white px-2.5 py-1.5 text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-blue-600\">\n              <option value=\"vocab\">📚 词汇四步精讲 ({{N}} 词：单词→中文→英释→例句)</option>\n              <option value=\"passage_bilingual\" selected>📰 场景短文带读 · 双语精读 ({{S}} 句：英→中→英)</option>\n              <option value=\"passage_en\">📰 场景短文带读 · 纯英文逐句带读 ({{S}} 句)</option>\n              <option value=\"full_course\">🎓 完整课程合集 ({{N}} 词精讲 + 短文双语带读)</option>\n            </select>\n          </div>\n          <div>\n            <label for=\"exp-repeat\" class=\"block font-semibold text-slate-600 mb-1\">单词朗读次数</label>\n            <select id=\"exp-repeat\" class=\"w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-slate-800 font-medium\">\n              <option value=\"2\" selected>2 遍（推荐）</option>\n              <option value=\"1\">1 遍</option>\n            </select>\n          </div>\n          <div>\n            <label for=\"exp-rate\" class=\"block font-semibold text-slate-600 mb-1\">朗读语速</label>\n            <select id=\"exp-rate\" class=\"w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-slate-800 font-medium\">\n              <option value=\"0.75\">0.75x（慢速）</option>\n              <option value=\"0.9\">0.9x（清晰）</option>\n              <option value=\"1.0\" selected>1.0x（标准）</option>\n            </select>\n          </div>\n          <div>\n            <label for=\"exp-pause\" class=\"block font-semibold text-slate-600 mb-1\">停顿间隔</label>\n            <select id=\"exp-pause\" class=\"w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-slate-800 font-medium\">\n              <option value=\"600\">短 (0.6s)</option>\n              <option value=\"1000\" selected>标准 (1.0s)</option>\n              <option value=\"1500\">长 (1.5s)</option>\n            </select>\n          </div>\n          <div class=\"sm:col-span-2 lg:col-span-5 flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-200/70\">\n            <div class=\"flex items-center gap-2\">\n              <label for=\"exp-scope\" class=\"font-semibold text-slate-600\">词汇范围：</label>\n              <select id=\"exp-scope\" class=\"rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-slate-800 font-medium\">\n                <option value=\"all\" selected>全部 {{N}} 词</option>\n                <option value=\"pending\">仅未掌握的词</option>\n              </select>\n            </div>\n            <span class=\"text-[11px] text-slate-500\">提示：音标采用 DejaVu / Noto Sans 专用字形栈，导出零乱码</span>\n          </div>\n        </div>\n\n        <!-- 两种导出方式切换 Tab -->\n        <div class=\"flex border-b border-slate-200 gap-2\">\n          <button type=\"button\" data-exptab=\"record\" class=\"exptab-btn px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 border-blue-700 text-blue-900 transition\">\n            🎬 浏览器预览 & 录制导出 MP4\n          </button>\n          <button type=\"button\" data-exptab=\"python\" class=\"exptab-btn px-4 py-2.5 text-xs sm:text-sm font-medium border-b-2 border-transparent text-slate-500 hover:text-slate-800 transition\">\n            ⚡ 本地 / WSL / Colab 一键生成 1080p MP4 或 MP3 脚本\n          </button>\n        </div>\n\n        <!-- Tab 1: 浏览器预览 & 录制导出 MP4 -->\n        <div id=\"exppanel-record\" class=\"space-y-4\">\n          <div class=\"bg-blue-50/70 border border-blue-200 rounded-xl p-3.5 text-xs sm:text-sm text-blue-950 space-y-1.5\">\n            <p class=\"font-bold\">两步直接在浏览器生成高清同步带读 MP4 视频：</p>\n            <p>1. 点击下方「开始录制并导出 MP4」，在浏览器弹窗中选择 <strong>「当前标签页 (Current Tab)」</strong>。</p>\n            <p>2. 务必勾选左下角 <strong>「分享标签页音频 (Share tab audio)」</strong>，系统将自动播完并下载 <code>CELPIP_Day{{D}}_Sync.mp4</code>。</p>\n          </div>\n\n          <!-- 录制实时进度条 -->\n          <div id=\"rec-progress-box\" class=\"hidden bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2\">\n            <div class=\"flex items-center justify-between text-xs font-semibold text-slate-700\">\n              <span id=\"rec-status-text\">准备录制...</span>\n              <span id=\"rec-percent\" class=\"text-blue-700\">0%</span>\n            </div>\n            <div class=\"w-full bg-slate-200 rounded-full h-2.5 overflow-hidden\">\n              <div id=\"rec-progress-bar\" class=\"bg-blue-600 h-2.5 rounded-full transition-all duration-300\" style=\"width: 0%\"></div>\n            </div>\n          </div>\n\n          <!-- 权限或沙盒错误提示区 -->\n          <div id=\"rec-error-box\" class=\"hidden bg-amber-50 border border-amber-300 rounded-xl p-3.5 text-xs sm:text-sm text-amber-900 leading-relaxed\"></div>\n\n          <div class=\"flex flex-wrap items-center gap-3\">\n            <button id=\"btn-start-record\" type=\"button\" class=\"inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold shadow-sm transition\">\n              <span>🎬</span>\n              <span>开始录制并导出 MP4</span>\n            </button>\n            <button id=\"btn-stop-record\" type=\"button\" class=\"hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold shadow-sm transition\">\n              <span>⏹</span>\n              <span>停止并立即导出已录视频</span>\n            </button>\n          </div>\n        </div>\n\n        <!-- Tab 2: 本地 / WSL / Colab 一键生成 1080p MP4 或 MP3 脚本 -->\n        <div id=\"exppanel-python\" class=\"hidden space-y-4\">\n          <div class=\"bg-emerald-50/70 border border-emerald-200 rounded-xl p-3.5 text-xs sm:text-sm text-emerald-950 space-y-1.5\">\n            <p class=\"font-bold\">✨ 录音棚级 1920×1080p 加拿大真人神经语音 MP4 & 纯 MP3：</p>\n            <p>脚本自动读取当前选择的<strong>导出模式</strong>（词汇精讲 / 场景短文带读 / 完整课程），使用 <code>edge-tts</code>（加拿大英语 <code>en-CA</code> + 中文女声 <code>zh-CN</code>）与双字体渲染（<code>DejaVuSans</code> 专责音标 + <code>NotoSansCJK</code> 专责中文），零乱码输出。</p>\n          </div>\n\n          <!-- 加拿大音色选择 -->\n          <div class=\"flex flex-wrap items-center gap-3\">\n            <label for=\"py-ca-voice\" class=\"text-xs sm:text-sm font-semibold text-slate-700\">选择加拿大英语音色：</label>\n            <select id=\"py-ca-voice\" class=\"rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs sm:text-sm text-slate-800 font-medium\">\n              <option value=\"en-CA-LiamNeural\" selected>🇨🇦 加拿大男声 Liam (en-CA-LiamNeural)</option>\n              <option value=\"en-CA-ClaraNeural\">🇨🇦 加拿大女声 Clara (en-CA-ClaraNeural)</option>\n            </select>\n          </div>\n\n          <!-- 下载脚本按钮 -->\n          <div class=\"flex flex-wrap items-center gap-3\">\n            <button id=\"btn-download-py-mp4\" type=\"button\" class=\"inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm transition\">\n              <span>⬇️</span>\n              <span>下载 1080p MP4 脚本 (generate_day{{D}}_mp4.py)</span>\n            </button>\n            <button id=\"btn-download-py-mp3\" type=\"button\" class=\"inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold shadow-sm transition\">\n              <span>⬇️</span>\n              <span>下载纯音频 MP3 脚本 (generate_day{{D}}_mp3.py)</span>\n            </button>\n          </div>\n\n          <!-- 一键复制运行命令 -->\n          <div class=\"space-y-1.5\">\n            <div class=\"text-xs font-semibold text-slate-500\">在本地 / WSL / Colab 中运行以下命令即可生成高清同步视频：</div>\n            <div class=\"flex items-center justify-between gap-2 bg-slate-900 text-slate-100 rounded-xl px-4 py-3 font-mono text-xs sm:text-sm\">\n              <code id=\"py-cmd-text\" class=\"overflow-x-auto whitespace-nowrap\">sudo apt update && sudo apt install -y ffmpeg fonts-dejavu-core fonts-noto-cjk python3-venv && python3 -m venv ~/.celpip-venv && ~/.celpip-venv/bin/pip install edge-tts pillow && ~/.celpip-venv/bin/python generate_day{{D}}_mp4.py</code>\n              <button id=\"btn-copy-py-cmd\" type=\"button\" class=\"shrink-0 px-3 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-xs font-sans font-semibold transition\">\n                复制命令\n              </button>\n            </div>\n          </div>\n        </div>\n      </div>\n    </div>\n  </div>\n\n  <!-- 底部轻提示 Toast -->\n  <div id=\"toast\" class=\"fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-medium shadow-lg opacity-0 pointer-events-none transition-opacity duration-200\">\n    提示信息\n  </div>\n\n  ";
  html = html.split('{{SUBTITLE}}').join(M.subtitle).split('{{THEME}}').join(M.theme)
    .split('{{PT}}').join(esc(PASSAGE_TITLE)).split('{{PTZ}}').join(esc(PASSAGE_TITLE_ZH))
    .split('{{D}}').join(String(M.day)).split('{{N}}').join(String(VOCAB_DATA.length)).split('{{S}}').join(String(PASSAGE_DATA.length));
  document.body.insertAdjacentHTML('afterbegin', html);
  document.title = 'CELPIP CLB 7 每日词汇 · Day ' + M.day + ' — ' + M.theme + ' · 共 ' + VOCAB_DATA.length + ' 词 + 场景短文带读';
})();

    // 数据（VOCAB_DATA 等）在 data/dayNN.js 里
    // ==================== 3. 全局状态与持久化 ====================
    const STORAGE_KEY = "celpip_d" + (DAY_META.uid || DAY_META.day) + "_" + VOCAB_DATA.length + "_v1";
    let state = {
      mastered: {},
      sentences: {}
    };

    let currentFilter = "all";
    let globalReveal = false;
    let cardRevealMap = {};

    // 音频状态
    window.__activeUtterances = [];
    let enVoices = [];
    let zhVoices = [];
    let selectedEnVoiceURI = "";
    let selectedZhVoiceURI = "";
    let audioEngine = "auto";
    let speechRate = 1.0;
    let currentOnlineAudio = null;
    let activeSpeakBtn = null;
    let sequenceToken = 0;
    let isPlayingAll = false;

    // 短文状态
    let passageShowZh = true;
    let isReadingPassage = false;
    let passageReadMode = "en";
    let rqAnswers = {};

    // 同步提词器状态
    let tpBlind = false;
    let lastReplayFn = null;
    let karaokeInterval = null;

    // 听力盲测状态
    let quizMode = "word2def";
    let quizQuestions = [];
    let quizIdx = 0;
    let quizScore = 0;
    let quizMissed = [];
    let quizAnswered = false;

    // 1280x720 Canvas 与 MP4 录制状态
    let canvasState = {
      scene: "passage",
      wordIdx: 0,
      totalWords: 13,
      stepKey: "en1",
      sentenceIdx: 0,
      totalSentences: 10,
      activeWordIdx: -1,
      isAnimating: false
    };
    let canvasRafId = null;
    let isPreviewingVideo = false;
    let isRecordingExport = false;
    let mediaRecorder = null;
    let recordedChunks = [];
    let recTabStream = null;
    let recCombinedStream = null;
    let recMimeType = "video/mp4";
    let recFileExt = "mp4";

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          state.mastered = parsed.mastered || {};
          state.sentences = parsed.sentences || {};
        }
      } catch (err) {
        console.warn("读取本地进度失败:", err);
      }
      VOCAB_DATA.forEach(item => {
        if (typeof state.mastered[item.word] !== "boolean") state.mastered[item.word] = false;
        if (typeof state.sentences[item.word] !== "string") state.sentences[item.word] = "";
      });
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (err) {
        console.warn("保存本地进度失败:", err);
      }
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    let toastTimer = null;
    function showToast(msg) {
      const el = document.getElementById("toast");
      el.textContent = msg;
      el.classList.remove("opacity-0");
      el.classList.add("opacity-100");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        el.classList.remove("opacity-100");
        el.classList.add("opacity-0");
      }, 2600);
    }

    function sleep(ms) {
      return new Promise(resolve => setTimeout(resolve, ms));
    }

    function hasTargetWord(sentence, item) {
      if (!sentence || !sentence.trim()) return false;
      const lower = sentence.toLowerCase();
      return item.stems.some(stem => new RegExp("\\b" + stem + "\\b", "i").test(lower));
    }

    function getFilteredWords() {
      return VOCAB_DATA.filter(item => {
        if (currentFilter === "pending") return !state.mastered[item.word];
        if (currentFilter === "mastered") return !!state.mastered[item.word];
        return true;
      });
    }

    function updateStats() {
      let masteredCount = 0;
      let sentCount = 0;
      VOCAB_DATA.forEach(item => {
        if (state.mastered[item.word]) masteredCount++;
        if (state.sentences[item.word] && state.sentences[item.word].trim().length > 0) sentCount++;
      });

      const pendingCount = VOCAB_DATA.length - masteredCount;
      document.getElementById("stat-mastered").textContent = masteredCount;
      document.getElementById("stat-sentences").textContent = sentCount;
      document.getElementById("progress-bar").style.width = ((masteredCount / VOCAB_DATA.length) * 100) + "%";
      document.getElementById("count-pending").textContent = pendingCount;
      document.getElementById("count-mastered").textContent = masteredCount;
      document.getElementById("tab-sent-count").textContent = sentCount;
    }

    // ==================== 4. 系统语音加载与双引擎播放 ====================
    function loadVoices() {
      const enSel = document.getElementById("voice-en-select");
      const zhSel = document.getElementById("voice-zh-select");
      if (!("speechSynthesis" in window)) {
        enSel.innerHTML = '<option value="">无系统语音(自动在线兜底)</option>';
        zhSel.innerHTML = '<option value="">无系统语音(自动在线兜底)</option>';
        return;
      }

      const all = window.speechSynthesis.getVoices() || [];
      if (all.length === 0) return;

      enVoices = all.filter(v => v.lang && v.lang.toLowerCase().startsWith("en"));
      enVoices.sort((a, b) => {
        const rank = v => {
          const l = v.lang.toLowerCase().replace("_", "-");
          if (l === "en-ca") return 0;
          if (l === "en-us") return 1;
          if (l === "en-gb") return 2;
          return 3;
        };
        return rank(a) - rank(b);
      });

      zhVoices = all.filter(v => v.lang && v.lang.toLowerCase().startsWith("zh"));
      zhVoices.sort((a, b) => {
        const rank = v => {
          const l = v.lang.toLowerCase().replace("_", "-");
          if (l === "zh-cn") return 0;
          if (l === "zh-tw") return 1;
          if (l === "zh-hk") return 2;
          return 3;
        };
        return rank(a) - rank(b);
      });

      if (enVoices.length > 0) {
        enSel.innerHTML = enVoices.map(v => {
          const l = v.lang.toLowerCase().replace("_", "-");
          const flag = l === "en-ca" ? "🇨🇦 " : l === "en-us" ? "🇺🇸 " : l === "en-gb" ? "🇬🇧 " : "🌐 ";
          return '<option value="' + escapeHtml(v.voiceURI) + '">' + flag + escapeHtml(v.name) + ' (' + v.lang + ')</option>';
        }).join("");
        if (!selectedEnVoiceURI || !enVoices.some(v => v.voiceURI === selectedEnVoiceURI)) {
          selectedEnVoiceURI = enVoices[0].voiceURI;
        }
        enSel.value = selectedEnVoiceURI;
      } else {
        enSel.innerHTML = '<option value="">未检测到英文语音(自动兜底)</option>';
      }

      if (zhVoices.length > 0) {
        zhSel.innerHTML = zhVoices.map(v => '<option value="' + escapeHtml(v.voiceURI) + '">🇨🇳 ' + escapeHtml(v.name) + ' (' + v.lang + ')</option>').join("");
        if (!selectedZhVoiceURI || !zhVoices.some(v => v.voiceURI === selectedZhVoiceURI)) {
          selectedZhVoiceURI = zhVoices[0].voiceURI;
        }
        zhSel.value = selectedZhVoiceURI;
      } else {
        zhSel.innerHTML = '<option value="">未检测到中文语音(自动兜底)</option>';
      }
    }

    function clearSpeakBtnHighlight() {
      if (activeSpeakBtn) {
        activeSpeakBtn.classList.remove("is-speaking");
        activeSpeakBtn = null;
      }
    }

    function clearStepHighlights() {
      document.querySelectorAll(".step-active").forEach(el => el.classList.remove("step-active"));
      document.querySelectorAll(".playing-card").forEach(el => el.classList.remove("playing-card"));
      document.querySelectorAll(".passage-active").forEach(el => el.classList.remove("passage-active"));
    }

    function stopKaraokeTimer() {
      if (karaokeInterval) {
        clearInterval(karaokeInterval);
        karaokeInterval = null;
      }
    }

    // ==================== 5. 同步朗读字幕提词器控制 ====================
    function showTeleprompter(meta, stepLabel, primaryText, secondaryText, isKaraokeEn) {
      const dock = document.getElementById("sync-teleprompter");
      dock.classList.remove("translate-y-full", "opacity-0", "pointer-events-none");
      dock.classList.add("translate-y-0", "opacity-100");

      document.getElementById("tp-pulse-dot").classList.remove("hidden");
      document.getElementById("tp-solid-dot").className = "relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500";

      if (meta && meta.isPassage) {
        document.getElementById("tp-word-badge").textContent = "短文 " + String(meta.id).padStart(2, "0") + "/" + PASSAGE_DATA.length;
        document.getElementById("tp-word-title").textContent = "场景短文精读";
        document.getElementById("tp-word-ipa").textContent = meta.words.length ? meta.words.join(" · ") : "语境衔接句";
      } else if (meta) {
        document.getElementById("tp-word-badge").textContent = "#" + String(meta.id).padStart(2, "0");
        document.getElementById("tp-word-title").textContent = meta.word;
        document.getElementById("tp-word-ipa").textContent = meta.ipa;
      } else {
        document.getElementById("tp-word-badge").textContent = "AUDIO";
        document.getElementById("tp-word-title").textContent = "声音测试";
        document.getElementById("tp-word-ipa").textContent = "";
      }

      document.getElementById("tp-step-pill").textContent = stepLabel;
      const priEl = document.getElementById("tp-primary-text");
      const secEl = document.getElementById("tp-secondary-text");

      if (isKaraokeEn) {
        const words = primaryText.trim().split(/\s+/);
        priEl.innerHTML = words.map((w, i) => '<span class="tp-word" data-widx="' + i + '">' + escapeHtml(w) + '</span>').join(" ");
      } else {
        priEl.textContent = primaryText;
      }
      secEl.textContent = secondaryText || "";
    }

    function updateTeleprompterWordIndex(wordIdx) {
      canvasState.activeWordIdx = wordIdx;
      const spans = document.querySelectorAll("#tp-primary-text .tp-word");
      spans.forEach((sp, i) => {
        sp.classList.toggle("tp-word-active", i === wordIdx);
        sp.classList.toggle("tp-word-spoken", i < wordIdx);
      });
    }

    function setTeleprompterStoppedState() {
      stopKaraokeTimer();
      document.getElementById("tp-pulse-dot").classList.add("hidden");
      document.getElementById("tp-solid-dot").className = "relative inline-flex rounded-full h-2.5 w-2.5 bg-slate-500";
      document.getElementById("tp-step-pill").textContent = "已停止";
    }

    function hideTeleprompter() {
      const dock = document.getElementById("sync-teleprompter");
      dock.classList.add("translate-y-full", "opacity-0", "pointer-events-none");
      dock.classList.remove("translate-y-0", "opacity-100");
    }

    function stopAllAudio() {
      sequenceToken++;
      stopKaraokeTimer();
      setTeleprompterStoppedState();

      if (isPlayingAll) {
        isPlayingAll = false;
        const btn = document.getElementById("btn-play-all");
        btn.classList.remove("bg-rose-600", "hover:bg-rose-700");
        btn.classList.add("bg-blue-900", "hover:bg-blue-800");
        document.getElementById("play-all-icon").textContent = "🎧";
        document.getElementById("play-all-label").textContent = "全部连播（磨耳朵）";
      }

      if (isReadingPassage) {
        isReadingPassage = false;
        const btnEn = document.getElementById("btn-passage-read-en");
        const btnBi = document.getElementById("btn-passage-read-bi");
        btnEn.classList.remove("bg-rose-600", "hover:bg-rose-700");
        btnEn.classList.add("bg-blue-900", "hover:bg-blue-800");
        document.getElementById("passage-en-icon").textContent = "🎧";
        document.getElementById("passage-en-label").textContent = "全文带读 (纯英文)";

        btnBi.classList.remove("bg-rose-600", "hover:bg-rose-700");
        btnBi.classList.add("bg-indigo-600", "hover:bg-indigo-700");
        document.getElementById("passage-bi-icon").textContent = "🌐";
        document.getElementById("passage-bi-label").textContent = "双语精读带读 (英→中→英)";
      }

      if ("speechSynthesis" in window) {
        try { window.speechSynthesis.cancel(); } catch (e) {}
      }
      if (currentOnlineAudio) {
        try {
          currentOnlineAudio.pause();
          currentOnlineAudio.currentTime = 0;
        } catch (e) {}
        currentOnlineAudio = null;
      }
      clearSpeakBtnHighlight();
      clearStepHighlights();
    }

    function startFallbackKaraoke(text, rate) {
      stopKaraokeTimer();
      const words = text.trim().split(/\s+/);
      if (words.length === 0) return;
      const estMsPerWord = Math.max(180, Math.round(360 / Math.max(rate, 0.5)));
      let idx = 0;
      updateTeleprompterWordIndex(0);
      karaokeInterval = setInterval(() => {
        idx++;
        if (idx < words.length) {
          updateTeleprompterWordIndex(idx);
        } else {
          stopKaraokeTimer();
        }
      }, estMsPerWord);
    }

    function playOnlineAudio(text, lang = "en", rate = speechRate, syncWords = false) {
      return new Promise(resolve => {
        if (!text || !text.trim()) return resolve();
        const url = lang === "zh"
          ? "https://dict.youdao.com/dictvoice?audio=" + encodeURIComponent(text) + "&le=zh"
          : "https://dict.youdao.com/dictvoice?audio=" + encodeURIComponent(text) + "&type=2";

        const audio = new Audio(url);
        currentOnlineAudio = audio;
        try { audio.playbackRate = Math.min(Math.max(rate, 0.5), 2.0); } catch (e) {}

        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          stopKaraokeTimer();
          if (syncWords) {
            const words = text.trim().split(/\s+/);
            updateTeleprompterWordIndex(words.length);
          }
          if (currentOnlineAudio === audio) currentOnlineAudio = null;
          resolve();
        };

        audio.onplaying = () => {
          if (syncWords && lang === "en") startFallbackKaraoke(text, rate);
        };
        audio.onended = finish;
        audio.onerror = finish;
        audio.play().catch(finish);
      });
    }

    function speakReliable(text, lang = "en", btnEl = null, customRate = null, syncWords = false) {
      const rate = customRate !== null ? customRate : speechRate;
      return new Promise(resolve => {
        if (!text || !text.trim()) return resolve();

        if (btnEl) {
          clearSpeakBtnHighlight();
          activeSpeakBtn = btnEl;
          btnEl.classList.add("is-speaking");
        }

        const finishAll = () => {
          stopKaraokeTimer();
          if (btnEl && activeSpeakBtn === btnEl) clearSpeakBtnHighlight();
          resolve();
        };

        const useOnlineFallback = (showNotice) => {
          if (showNotice && audioEngine === "auto") {
            showToast("系统语音无响应，已自动切换在线美音播放");
          }
          playOnlineAudio(text, lang, rate, syncWords).then(finishAll);
        };

        const targetVoices = lang === "zh" ? zhVoices : enVoices;
        if (audioEngine === "online" || !("speechSynthesis" in window) || targetVoices.length === 0) {
          return useOnlineFallback(audioEngine === "auto" && targetVoices.length === 0);
        }

        try {
          window.speechSynthesis.cancel();
        } catch (e) {}

        setTimeout(() => {
          try {
            window.speechSynthesis.resume();
            const utter = new SpeechSynthesisUtterance(text);
            window.__activeUtterances.push(utter);
            if (window.__activeUtterances.length > 20) window.__activeUtterances.shift();

            const chosenURI = lang === "zh" ? selectedZhVoiceURI : selectedEnVoiceURI;
            const voice = targetVoices.find(v => v.voiceURI === chosenURI) || targetVoices[0];
            if (voice) {
              utter.voice = voice;
              utter.lang = voice.lang;
            } else {
              utter.lang = lang === "zh" ? "zh-CN" : "en-CA";
            }
            utter.rate = rate;

            const words = syncWords && lang === "en" ? text.trim().split(/\s+/) : [];
            const wordStarts = [];
            if (words.length > 0) {
              let pos = 0;
              words.forEach(w => {
                const found = text.indexOf(w, pos);
                wordStarts.push(found >= 0 ? found : pos);
                pos = (found >= 0 ? found : pos) + w.length;
              });
            }

            let started = false;
            let settled = false;
            let gotBoundary = false;

            const startWatchdog = setTimeout(() => {
              if (!started && !settled) {
                settled = true;
                try { window.speechSynthesis.cancel(); } catch (e) {}
                useOnlineFallback(true);
              }
            }, 850);

            utter.onstart = () => {
              started = true;
              clearTimeout(startWatchdog);
              if (words.length > 0) {
                updateTeleprompterWordIndex(0);
                setTimeout(() => {
                  if (!gotBoundary && !settled) startFallbackKaraoke(text, rate);
                }, 350);
              }
            };

            utter.onboundary = (e) => {
              if (words.length > 0 && typeof e.charIndex === "number") {
                gotBoundary = true;
                stopKaraokeTimer();
                let wIdx = 0;
                for (let i = 0; i < wordStarts.length; i++) {
                  if (e.charIndex >= wordStarts[i]) wIdx = i;
                  else break;
                }
                updateTeleprompterWordIndex(wIdx);
              }
            };

            utter.onend = () => {
              clearTimeout(startWatchdog);
              if (!settled) {
                settled = true;
                if (words.length > 0) updateTeleprompterWordIndex(words.length);
                finishAll();
              }
            };

            utter.onerror = () => {
              clearTimeout(startWatchdog);
              if (!settled) {
                settled = true;
                useOnlineFallback(true);
              }
            };

            window.speechSynthesis.speak(utter);
          } catch (err) {
            useOnlineFallback(true);
          }
        }, 70);
      });
    }

    // ==================== 6. 词汇卡片与四步连读 ====================
    // 近义词 / 易混淆词 / 固定词组：点击朗读
    window.sayText = function (btnEl) { speakReliable(btnEl.getAttribute("data-say"), "en", btnEl); };

    window.playItem = async function(index, field, btnEl) {
      const item = VOCAB_DATA[index];
      if (!item) return;
      stopAllAudio();
      const myToken = ++sequenceToken;
      lastReplayFn = () => window.playItem(index, field, null);

      if (field === "word") {
        showTeleprompter(item, "单词读音", item.word, item.zh, true);
        await speakReliable(item.word, "en", btnEl, speechRate, true);
        if (myToken === sequenceToken) setTeleprompterStoppedState();
      } else if (field === "zh") {
        showTeleprompter(item, "中文释义", item.zh, item.word, false);
        await speakReliable(item.zh, "zh", btnEl, speechRate, false);
        if (myToken === sequenceToken) setTeleprompterStoppedState();
      } else if (field === "enDef") {
        showTeleprompter(item, "英文释义", item.en, item.zh, true);
        await speakReliable(item.en, "en", btnEl, speechRate, true);
        if (myToken === sequenceToken) setTeleprompterStoppedState();
      } else if (field === "example") {
        showTeleprompter(item, "场景例句", item.example, item.exampleZh, true);
        await speakReliable(item.example, "en", btnEl, speechRate, true);
        if (myToken === sequenceToken) setTeleprompterStoppedState();
      } else if (field === "full") {
        const repeat = parseInt(document.getElementById("play-word-repeat").value, 10) || 2;
        await playCardFourSteps(index, myToken, repeat, speechRate, 650, btnEl);
        if (myToken === sequenceToken) setTeleprompterStoppedState();
      }
    };

    window.playCollocation = async function(index, colIndex, btnEl) {
      const item = VOCAB_DATA[index];
      if (!item || !item.collocations[colIndex]) return;
      stopAllAudio();
      const myToken = ++sequenceToken;
      const colText = item.collocations[colIndex];
      lastReplayFn = () => window.playCollocation(index, colIndex, null);
      showTeleprompter(item, "常见搭配", colText, item.zh, true);
      await speakReliable(colText, "en", btnEl, speechRate, true);
      if (myToken === sequenceToken) setTeleprompterStoppedState();
    };

    window.speakUserSentence = async function(index, btnEl) {
      const item = VOCAB_DATA[index];
      if (!item) return;
      const text = state.sentences[item.word];
      if (!text || !text.trim()) {
        showToast("请先写下你的造句再朗读");
        return;
      }
      stopAllAudio();
      const myToken = ++sequenceToken;
      lastReplayFn = () => window.speakUserSentence(index, null);
      showTeleprompter(item, "我的造句", text, item.zh, true);
      await speakReliable(text, "en", btnEl, speechRate, true);
      if (myToken === sequenceToken) setTeleprompterStoppedState();
    };

    async function playCardFourSteps(index, token, wordRepeat = 2, rate = speechRate, pauseMs = 700, btnEl = null, onStepChange = null) {
      const item = VOCAB_DATA[index];
      if (!item || token !== sequenceToken) return;

      const cardEl = document.getElementById("card-" + item.word);
      if (cardEl) cardEl.classList.add("playing-card");

      const setStep = (stepName) => {
        if (onStepChange) onStepChange(stepName);
        document.querySelectorAll("#card-" + item.word + " .step-pill").forEach(el => {
          el.classList.toggle("step-active", el.dataset.step === stepName);
        });
      };

      // 1. 单词读音
      setStep("word");
      showTeleprompter(item, "1. 单词读音", item.word, item.zh, true);
      for (let r = 0; r < wordRepeat; r++) {
        if (token !== sequenceToken) return;
        await speakReliable(item.word, "en", btnEl, rate, true);
        if (r < wordRepeat - 1) await sleep(Math.min(pauseMs, 550));
      }
      if (token !== sequenceToken) return;
      await sleep(pauseMs);

      // 2. 中文意思
      if (token !== sequenceToken) return;
      setStep("zh");
      showTeleprompter(item, "2. 中文意思", item.zh, item.word + " " + item.ipa, false);
      await speakReliable(item.zh, "zh", btnEl, rate, false);
      if (token !== sequenceToken) return;
      await sleep(pauseMs);

      // 3. 英文意思
      if (token !== sequenceToken) return;
      setStep("enDef");
      showTeleprompter(item, "3. 英文意思", item.en, item.zh, true);
      await speakReliable(item.en, "en", btnEl, rate, true);
      if (token !== sequenceToken) return;
      await sleep(pauseMs);

      // 4. 例句
      if (token !== sequenceToken) return;
      setStep("example");
      showTeleprompter(item, "4. 场景例句", item.example, item.exampleZh, true);
      await speakReliable(item.example, "en", btnEl, rate, true);

      if (token === sequenceToken) {
        setStep("");
        if (cardEl && !isPlayingAll) cardEl.classList.remove("playing-card");
      }
    }

    async function togglePlayAll() {
      if (isPlayingAll) {
        stopAllAudio();
        return;
      }

      const list = getFilteredWords();
      if (list.length === 0) {
        showToast("当前筛选列表为空，无法连播");
        return;
      }

      switchTab("learn");
      stopAllAudio();
      isPlayingAll = true;
      const myToken = ++sequenceToken;
      const repeat = parseInt(document.getElementById("play-word-repeat").value, 10) || 2;
      lastReplayFn = () => { if (!isPlayingAll) togglePlayAll(); };

      const btn = document.getElementById("btn-play-all");
      btn.classList.remove("bg-blue-900", "hover:bg-blue-800");
      btn.classList.add("bg-rose-600", "hover:bg-rose-700");
      document.getElementById("play-all-icon").textContent = "⏹";

      for (let i = 0; i < list.length; i++) {
        if (!isPlayingAll || myToken !== sequenceToken) break;
        const item = list[i];
        const origIdx = VOCAB_DATA.findIndex(v => v.word === item.word);
        document.getElementById("play-all-label").textContent = "停止连播 (" + (i + 1) + "/" + list.length + ": " + item.word + ")";

        clearStepHighlights();
        const cardEl = document.getElementById("card-" + item.word);
        if (cardEl) {
          cardEl.classList.add("playing-card");
          cardEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }

        await playCardFourSteps(origIdx, myToken, repeat, speechRate, 700, null);
        if (!isPlayingAll || myToken !== sequenceToken) break;
        await sleep(800);
      }

      if (isPlayingAll && myToken === sequenceToken) {
        stopAllAudio();
        showToast("🎉 当前列表四步连播已全部完成！");
      }
    }

    function renderCards() {
      const container = document.getElementById("cards-container");
      const list = getFilteredWords();

      if (list.length === 0) {
        container.innerHTML = '<div class="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500"><div class="text-3xl mb-2">📭</div><p class="text-sm font-medium">当前筛选条件下暂无词汇</p></div>';
        return;
      }

      container.innerHTML = list.map(item => {
        const idx = VOCAB_DATA.findIndex(v => v.word === item.word);
        const isMastered = !!state.mastered[item.word];
        const isRevealed = globalReveal || !!cardRevealMap[item.word];
        const userSent = state.sentences[item.word] || "";
        const usedTarget = hasTargetWord(userSent, item);
        const numStr = String(item.id).padStart(2, "0");

        const colHtml = item.collocations.map((col, cIdx) => (
          '<button type="button" onclick="playCollocation(' + idx + ', ' + cIdx + ', this)" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-slate-700 hover:text-blue-800 text-xs sm:text-sm font-medium transition">' +
            '<span class="text-blue-600 text-xs">🔊</span>' +
            '<span>' + escapeHtml(col) + '</span>' +
          '</button>'
        )).join("");

        const relatedHtml = item.related.map(r => (
          '<span class="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 text-xs font-medium">' + escapeHtml(r) + '</span>'
        )).join("");

        // 近义词辨析、易混淆词、固定词组（_tools/enrich.json，2026-12-16）
        const sayBtn = (t) => '<button type="button" data-say="' + escapeHtml(t) + '" onclick="sayText(this)" class="text-blue-600 hover:text-blue-800 text-xs ml-1" title="朗读">🔊</button>';
        const pairRows = (arr, cls) => (arr || []).map(x => (
          '<li class="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 py-1">' +
            '<span class="font-bold ' + cls + '">' + escapeHtml(x[0]) + '</span>' + sayBtn(x[0]) +
            '<span class="text-slate-600 text-xs sm:text-sm">' + escapeHtml(x[1]) + '</span>' +
            (x[2] ? '<span class="text-slate-500 text-xs">— ' + escapeHtml(x[2]) + '</span>' : '') +
          '</li>')).join("");
        const extraParts = [];
        if (item.syn && item.syn.length) extraParts.push('<div><div class="text-xs font-semibold text-emerald-700 mb-1">近义词辨析</div><ul class="divide-y divide-slate-100">' + pairRows(item.syn, "text-emerald-800") + '</ul></div>');
        if (item.conf && item.conf.length) extraParts.push('<div><div class="text-xs font-semibold text-rose-700 mb-1">易混淆词</div><ul class="divide-y divide-slate-100">' + pairRows(item.conf, "text-rose-800") + '</ul></div>');
        if (item.phr && item.phr.length) extraParts.push('<div><div class="text-xs font-semibold text-indigo-700 mb-1">固定词组</div><ul class="divide-y divide-slate-100">' + pairRows(item.phr, "text-indigo-800") + '</ul></div>');
        const extraHtml = extraParts.length ? '<div class="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-50/60 border border-slate-200 rounded-xl p-3.5">' + extraParts.join("") + '</div>' : '';

        const noteHtml = item.celpipNote
          ? '<div class="mt-2.5 px-3 py-2 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-800 font-medium">💡 ' + escapeHtml(item.celpipNote) + '</div>'
          : '';

        // 考频标签：在 14 套 CELPIP 练习题中出现的套数
        const fq = item.freq;
        const freqHtml = fq ? (function () {
          const lv = fq.tests >= 4 ? ["★★★ 高频", "bg-rose-50 text-rose-700 border-rose-200"] : fq.tests >= 2 ? ["★★ 中频", "bg-amber-50 text-amber-800 border-amber-200"] : ["★ 低频", "bg-slate-50 text-slate-500 border-slate-200"];
          return '<span class="px-2 py-0.5 text-xs font-bold rounded-md border ' + lv[1] + '" title="出现在：' + escapeHtml(fq.which.map(w => /^Set/.test(w) ? w : "Test " + w).join("、")) + '">考频 ' + lv[0] + ' · ' + fq.tests + '/14 套 · ' + fq.n + ' 次</span>';
        })() : '';

        const badgeClass = usedTarget ? "text-emerald-600" : (userSent.trim() ? "text-amber-600" : "text-slate-400");
        const badgeText = usedTarget ? "✓ 已包含目标词" : (userSent.trim() ? ("提示：请用上 " + item.word) : "");

        return (
          '<article id="card-' + item.word + '" class="bg-white rounded-2xl border ' + (isMastered ? "border-emerald-300" : "border-slate-200") + ' shadow-sm p-5 sm:p-6 transition-all duration-200 hover:shadow-md">' +
            '<div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-100">' +
              '<div>' +
                '<div class="flex flex-wrap items-center gap-2">' +
                  '<span class="px-2 py-0.5 text-xs font-bold rounded-md bg-slate-100 text-slate-500">#' + numStr + '</span>' +
                  '<h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">' + item.word + '</h2>' +
                  '<span class="px-2 py-0.5 text-xs font-semibold rounded-md bg-blue-50 text-blue-800 border border-blue-100">' + item.pos + '</span>' +
                  '<span class="text-sm ipa-text text-slate-500">' + item.ipa + '</span>' +
                  freqHtml +
                '</div>' +
                '<div class="flex flex-wrap items-center gap-2 mt-2.5">' +
                  '<button type="button" onclick="playItem(' + idx + ', \'word\', this)" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-semibold transition"><span>🔊</span><span>读单词</span></button>' +
                  '<button type="button" onclick="playItem(' + idx + ', \'full\', this)" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 text-xs font-semibold transition"><span>▶️</span><span>四步连读</span></button>' +
                '</div>' +
                '<div class="flex flex-wrap items-center gap-1.5 mt-2 text-[11px] text-slate-400">' +
                  '<span data-step="word" class="step-pill px-2 py-0.5 rounded border border-slate-200 bg-slate-50 transition">1.单词</span><span>→</span>' +
                  '<span data-step="zh" class="step-pill px-2 py-0.5 rounded border border-slate-200 bg-slate-50 transition">2.中文</span><span>→</span>' +
                  '<span data-step="enDef" class="step-pill px-2 py-0.5 rounded border border-slate-200 bg-slate-50 transition">3.英释</span><span>→</span>' +
                  '<span data-step="example" class="step-pill px-2 py-0.5 rounded border border-slate-200 bg-slate-50 transition">4.例句</span>' +
                '</div>' +
                '<p class="text-base sm:text-lg font-bold text-blue-950 mt-2.5">' + escapeHtml(item.zh) + '</p>' +
              '</div>' +
              '<button type="button" onclick="toggleMastered(' + idx + ')" class="self-start shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ' +
                (isMastered ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm" : "bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200") + '">' +
                '<span>' + (isMastered ? "✓ 已掌握" : "标为已掌握") + '</span>' +
              '</button>' +
            '</div>' +
            '<div class="mt-4 flex items-start justify-between gap-2">' +
              '<p class="text-sm text-slate-700 leading-relaxed"><span class="inline-block px-1.5 py-0.5 rounded bg-slate-100 text-[11px] font-bold text-slate-500 mr-2 align-middle">EN</span>' + escapeHtml(item.en) + '</p>' +
              '<button type="button" onclick="playItem(' + idx + ', \'enDef\', this)" class="shrink-0 px-2 py-1 rounded-lg bg-slate-100 hover:bg-blue-100 text-slate-600 hover:text-blue-800 text-xs font-medium transition" title="朗读英文释义">🔊</button>' +
            '</div>' +
            '<div class="mt-4">' +
              '<div class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">常见搭配（点击朗读）</div>' +
              '<div class="flex flex-wrap gap-2">' + colHtml + '</div>' +
              noteHtml +
            '</div>' +
            '<div class="mt-4 flex flex-wrap items-center gap-1.5">' +
              '<span class="text-xs font-semibold text-slate-400 mr-1">相关词：</span>' + relatedHtml +
            '</div>' +
            extraHtml +
            '<div class="mt-5 bg-slate-50 rounded-xl border border-slate-200 p-4">' +
              '<div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">' +
                '<span class="text-xs font-bold text-slate-600 flex items-center gap-1.5"><span>🎧</span> 听力训练 · 盲听例句</span>' +
                '<div class="flex items-center gap-2">' +
                  '<button type="button" onclick="playItem(' + idx + ', \'example\', this)" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold shadow-sm transition"><span>🔊</span><span>听例句</span></button>' +
                  '<button type="button" onclick="toggleCardBlind(' + idx + ')" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs font-medium transition"><span>👁️</span><span>' + (isRevealed ? "隐藏文本" : "显示文本") + '</span></button>' +
                '</div>' +
              '</div>' +
              '<div onclick="toggleCardBlind(' + idx + ')" class="' + (isRevealed ? "blind-clear" : "blind-blur") + ' py-1 space-y-1" title="点击切换显示/隐藏原文">' +
                '<p class="text-sm sm:text-base text-slate-800 font-medium leading-relaxed">' + escapeHtml(item.example) + '</p>' +
                '<p class="text-xs text-slate-500">' + escapeHtml(item.exampleZh) + '</p>' +
              '</div>' +
            '</div>' +
            '<div class="mt-5 pt-4 border-t border-slate-100">' +
              '<div class="flex flex-wrap items-center justify-between gap-2 mb-2">' +
                '<label for="input-' + item.word + '" class="text-xs font-bold text-slate-600">✍️ 主动使用 · 用 <span class="text-blue-700">' + item.word + '</span> 造句</label>' +
                '<div class="flex items-center gap-2">' +
                  '<span id="badge-' + item.word + '" class="text-xs font-semibold ' + badgeClass + '">' + badgeText + '</span>' +
                  '<button type="button" onclick="speakUserSentence(' + idx + ', this)" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-blue-800 text-xs font-medium transition"><span>🔊</span><span>朗读造句</span></button>' +
                '</div>' +
              '</div>' +
              '<textarea id="input-' + item.word + '" rows="2" placeholder="试着结合加拿大生活或工作场景，用 ' + item.word + ' 写一个英文句子（自动保存）..." oninput="onSentenceInput(' + idx + ', this.value)" class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition">' + escapeHtml(userSent) + '</textarea>' +
            '</div>' +
          '</article>'
        );
      }).join("");
    }

    window.toggleMastered = function(idx) {
      const item = VOCAB_DATA[idx];
      if (!item) return;
      state.mastered[item.word] = !state.mastered[item.word];
      saveState();
      updateStats();
      renderCards();
    };

    window.toggleCardBlind = function(idx) {
      const item = VOCAB_DATA[idx];
      if (!item) return;
      cardRevealMap[item.word] = !cardRevealMap[item.word];
      renderCards();
    };

    window.onSentenceInput = function(idx, val) {
      const item = VOCAB_DATA[idx];
      if (!item) return;
      state.sentences[item.word] = val;
      saveState();
      updateStats();

      const badge = document.getElementById("badge-" + item.word);
      if (badge) {
        if (hasTargetWord(val, item)) {
          badge.className = "text-xs font-semibold text-emerald-600";
          badge.textContent = "✓ 已包含目标词";
        } else if (val.trim()) {
          badge.className = "text-xs font-semibold text-amber-600";
          badge.textContent = "提示：请用上 " + item.word;
        } else {
          badge.className = "text-xs font-semibold text-slate-400";
          badge.textContent = "";
        }
      }
    };

    // ==================== 7. 场景短文精读（10 句） ====================
    function formatPassageEnglish(sentenceText, targetWords) {
      const parts = sentenceText.split(/(\s+)/);
      return parts.map(part => {
        if (/^\s+$/.test(part)) return part;
        const clean = part.replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, "").toLowerCase();
        const vocabIdx = VOCAB_DATA.findIndex(v =>
          targetWords.includes(v.word) && v.stems.some(st => st.toLowerCase() === clean)
        );
        if (vocabIdx >= 0) {
          return '<button type="button" onclick="showPassageWordCard(' + vocabIdx + ')" class="inline font-bold text-blue-800 bg-blue-100/90 hover:bg-blue-200 border-b-2 border-blue-500 px-1 rounded transition cursor-pointer" title="点击查看释义与音标">' + escapeHtml(part) + '</button>';
        }
        return escapeHtml(part);
      }).join("");
    }

    function renderPassage() {
      const listEl = document.getElementById("passage-list");
      if (!listEl) return;

      listEl.innerHTML = PASSAGE_DATA.map((s, idx) => {
        const numStr = String(s.id).padStart(2, "0");
        const chipsHtml = s.words.length > 0
          ? s.words.map(w => {
              const vIdx = VOCAB_DATA.findIndex(v => v.word === w);
              const vItem = VOCAB_DATA[vIdx];
              return '<button type="button" onclick="showPassageWordCard(' + vIdx + ')" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-xs font-semibold transition">' +
                '<span>' + w + '</span>' +
                '<span class="text-amber-700/80 font-normal">' + (vItem ? escapeHtml(vItem.zh) : "") + '</span>' +
              '</button>';
            }).join("")
          : '<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 text-xs">语境衔接句</span>';

        return (
          '<div id="passage-row-' + idx + '" class="rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition-all duration-200">' +
            '<div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">' +
              '<div class="flex-1 space-y-1.5">' +
                '<div class="flex flex-wrap items-center gap-2">' +
                  '<span class="px-2 py-0.5 text-xs font-bold rounded bg-slate-200/80 text-slate-700">句 ' + numStr + '</span>' +
                  '<div class="flex flex-wrap items-center gap-1.5">' + chipsHtml + '</div>' +
                '</div>' +
                '<p class="text-base sm:text-[17px] font-medium text-slate-900 leading-relaxed pt-0.5">' + formatPassageEnglish(s.en, s.words) + '</p>' +
                '<p class="passage-zh-item text-xs sm:text-sm text-slate-600 leading-relaxed ' + (passageShowZh ? "" : "hidden") + '">' + escapeHtml(s.zh) + '</p>' +
              '</div>' +
              '<div class="flex sm:flex-col items-center gap-1.5 shrink-0">' +
                '<button type="button" onclick="playPassageSentence(' + idx + ', \'en\', this)" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold shadow-xs transition"><span>🔊</span><span>朗读本句</span></button>' +
                '<button type="button" onclick="playPassageSentence(' + idx + ', \'bi\', this)" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 text-xs font-semibold transition"><span>🌐</span><span>英→中→英</span></button>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }).join("");

      renderReadingQuiz();
    }

    window.showPassageWordCard = function(vocabIdx) {
      const item = VOCAB_DATA[vocabIdx];
      if (!item) return;
      const box = document.getElementById("passage-word-quickcard");
      box.classList.remove("hidden");
      box.innerHTML =
        '<div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">' +
          '<div class="space-y-1.5">' +
            '<div class="flex flex-wrap items-center gap-2">' +
              '<span class="text-lg sm:text-xl font-extrabold text-slate-900">' + item.word + '</span>' +
              '<span class="px-2 py-0.5 text-xs font-semibold rounded bg-blue-100 text-blue-800">' + item.pos + '</span>' +
              '<span class="text-sm ipa-text text-slate-600">' + item.ipa + '</span>' +
              '<span class="text-sm font-bold text-blue-950">' + escapeHtml(item.zh) + '</span>' +
            '</div>' +
            '<p class="text-xs sm:text-sm text-slate-700">' + escapeHtml(item.en) + '</p>' +
            '<p class="text-xs text-slate-500">例句：' + escapeHtml(item.example) + '</p>' +
          '</div>' +
          '<div class="flex items-center gap-2 shrink-0">' +
            '<button type="button" onclick="playItem(' + vocabIdx + ', \'word\', this)" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-900 hover:bg-blue-800 text-white text-xs font-semibold transition"><span>🔊</span><span>朗读单词</span></button>' +
            '<button type="button" onclick="document.getElementById(\'passage-word-quickcard\').classList.add(\'hidden\')" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 text-xs font-bold">✕</button>' +
          '</div>' +
        '</div>';
    };

    function highlightPassageRow(idx) {
      clearStepHighlights();
      const row = document.getElementById("passage-row-" + idx);
      if (row) {
        row.classList.add("passage-active");
        row.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }

    async function playPassageSentenceCore(sIdx, token, mode = "en", rate = speechRate, pauseMs = 700, btnEl = null, onStepChange = null) {
      const s = PASSAGE_DATA[sIdx];
      if (!s || token !== sequenceToken) return;

      highlightPassageRow(sIdx);
      const tpMeta = { isPassage: true, id: s.id, words: s.words };

      if (mode === "en") {
        if (onStepChange) onStepChange("en1");
        showTeleprompter(tpMeta, "英文带读", s.en, s.zh, true);
        await speakReliable(s.en, "en", btnEl, rate, true);
      } else {
        if (onStepChange) onStepChange("en1");
        showTeleprompter(tpMeta, "1. 英文原句示范", s.en, s.zh, true);
        await speakReliable(s.en, "en", btnEl, rate, true);
        if (token !== sequenceToken) return;
        await sleep(pauseMs);

        if (token !== sequenceToken) return;
        if (onStepChange) onStepChange("zh");
        showTeleprompter(tpMeta, "2. 中文句意解析", s.zh, s.en, false);
        await speakReliable(s.zh, "zh", btnEl, rate, false);
        if (token !== sequenceToken) return;
        await sleep(pauseMs);

        if (token !== sequenceToken) return;
        if (onStepChange) onStepChange("en2");
        showTeleprompter(tpMeta, "3. 英文跟读巩固", s.en, s.zh, true);
        await speakReliable(s.en, "en", btnEl, rate, true);
      }
    }

    window.playPassageSentence = async function(sIdx, mode = "en", btnEl = null) {
      stopAllAudio();
      const myToken = ++sequenceToken;
      lastReplayFn = () => window.playPassageSentence(sIdx, mode, null);
      await playPassageSentenceCore(sIdx, myToken, mode, speechRate, 650, btnEl);
      if (myToken === sequenceToken) setTeleprompterStoppedState();
    };

    async function togglePassageReadAll(mode = "en") {
      if (isReadingPassage && passageReadMode === mode) {
        stopAllAudio();
        return;
      }

      switchTab("passage");
      stopAllAudio();
      isReadingPassage = true;
      passageReadMode = mode;
      const myToken = ++sequenceToken;
      lastReplayFn = () => { if (!isReadingPassage) togglePassageReadAll(mode); };

      const btn = mode === "en" ? document.getElementById("btn-passage-read-en") : document.getElementById("btn-passage-read-bi");
      const iconEl = document.getElementById(mode === "en" ? "passage-en-icon" : "passage-bi-icon");
      const labelEl = document.getElementById(mode === "en" ? "passage-en-label" : "passage-bi-label");

      btn.classList.remove("bg-blue-900", "hover:bg-blue-800", "bg-indigo-600", "hover:bg-indigo-700");
      btn.classList.add("bg-rose-600", "hover:bg-rose-700");
      iconEl.textContent = "⏹";

      for (let i = 0; i < PASSAGE_DATA.length; i++) {
        if (!isReadingPassage || myToken !== sequenceToken) break;
        labelEl.textContent = "停止带读 (" + (i + 1) + "/" + PASSAGE_DATA.length + ")";
        await playPassageSentenceCore(i, myToken, mode, speechRate, 700, null);
        if (!isReadingPassage || myToken !== sequenceToken) break;
        await sleep(750);
      }

      if (isReadingPassage && myToken === sequenceToken) {
        stopAllAudio();
        showToast(mode === "bi" ? "🎉 场景短文双语精读带读完成！" : "🎉 场景短文英文带读完成！");
      }
    }

    function renderReadingQuiz() {
      const container = document.getElementById("rq-container");
      if (!container) return;

      let rightCount = 0;
      READING_QUIZ.forEach((q, idx) => {
        if (rqAnswers[idx] === q.answer) rightCount++;
      });
      document.getElementById("rq-score-badge").textContent = "已答对 " + rightCount + " / " + READING_QUIZ.length + " 题";

      container.innerHTML = READING_QUIZ.map((q, qIdx) => {
        const chosen = rqAnswers[qIdx];
        const answered = typeof chosen === "number";

        const optsHtml = q.options.map((opt, oIdx) => {
          let cls = "border-slate-200 bg-white hover:border-blue-400 text-slate-800";
          if (answered) {
            if (oIdx === q.answer) cls = "border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold";
            else if (oIdx === chosen) cls = "border-rose-500 bg-rose-50 text-rose-950";
            else cls = "border-slate-200 bg-white/60 text-slate-500";
          }
          return (
            '<button type="button" onclick="answerReadingQuiz(' + qIdx + ', ' + oIdx + ')" class="text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition ' + cls + '">' +
              '<span class="font-bold mr-2">' + String.fromCharCode(65 + oIdx) + '.</span>' + escapeHtml(opt) +
            '</button>'
          );
        }).join("");

        const expHtml = answered
          ? '<div class="text-xs px-3 py-2 rounded-lg ' + (chosen === q.answer ? "bg-emerald-100/70 text-emerald-900" : "bg-amber-100/70 text-amber-900") + '">' +
              '<strong>' + (chosen === q.answer ? "✅ 回答正确！" : "💡 解析：") + '</strong> ' + escapeHtml(q.explanation) +
            '</div>'
          : '';

        return (
          '<div class="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5">' +
            '<p class="font-bold text-slate-900 text-sm sm:text-base">' + escapeHtml(q.question) + '</p>' +
            '<div class="grid grid-cols-1 gap-2">' + optsHtml + '</div>' +
            expHtml +
          '</div>'
        );
      }).join("");
    }

    window.answerReadingQuiz = function(qIdx, oIdx) {
      rqAnswers[qIdx] = oIdx;
      renderReadingQuiz();
    };

    // ==================== 8. 听力盲测模块 ====================
    function shuffle(arr) {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    function startQuiz(sourceList = VOCAB_DATA) {
      stopAllAudio();
      quizQuestions = shuffle(sourceList);
      quizIdx = 0;
      quizScore = 0;
      quizMissed = [];
      quizAnswered = false;

      document.getElementById("quiz-start-screen").classList.add("hidden");
      document.getElementById("quiz-result-screen").classList.add("hidden");
      document.getElementById("quiz-active-screen").classList.remove("hidden");

      renderQuizQuestion();
      playQuizAudio();
    }

    function renderQuizQuestion() {
      quizAnswered = false;
      const current = quizQuestions[quizIdx];
      document.getElementById("quiz-num").textContent = quizIdx + 1;
      document.getElementById("quiz-total").textContent = quizQuestions.length;
      document.getElementById("quiz-score").textContent = quizScore;
      document.getElementById("quiz-feedback").classList.add("hidden");
      document.getElementById("btn-quiz-next").classList.add("hidden");

      document.getElementById("quiz-mode-hint").textContent =
        quizMode === "word2def" ? "请仔细听单词发音，选出正确的中文释义" : "请仔细听例句音频，选出句子中包含的目标单词";

      const distractors = shuffle(VOCAB_DATA.filter(v => v.word !== current.word)).slice(0, 3);
      const options = shuffle([current, ...distractors]);

      const optEl = document.getElementById("quiz-options");
      optEl.innerHTML = options.map((opt) => {
        const origIdx = VOCAB_DATA.findIndex(v => v.word === opt.word);
        if (quizMode === "word2def") {
          return (
            '<button type="button" data-origidx="' + origIdx + '" onclick="answerQuiz(' + origIdx + ')" class="quiz-opt text-left p-4 rounded-xl border-2 border-slate-200 bg-white hover:border-blue-500 hover:bg-blue-50/40 transition">' +
              '<div class="font-bold text-slate-900 text-sm sm:text-base">' + escapeHtml(opt.zh) + '</div>' +
              '<div class="text-xs text-slate-400 mt-1">' + opt.pos + '</div>' +
            '</button>'
          );
        } else {
          return (
            '<button type="button" data-origidx="' + origIdx + '" onclick="answerQuiz(' + origIdx + ')" class="quiz-opt text-left p-4 rounded-xl border-2 border-slate-200 bg-white hover:border-blue-500 hover:bg-blue-50/40 transition">' +
              '<div class="font-extrabold text-slate-900 text-base">' + opt.word + '</div>' +
              '<div class="text-xs text-slate-500 mt-0.5">' + opt.pos + ' · ' + escapeHtml(opt.zh) + '</div>' +
            '</button>'
          );
        }
      }).join("");
    }

    function playQuizAudio() {
      const current = quizQuestions[quizIdx];
      if (!current) return;
      const text = quizMode === "word2def" ? current.word : current.example;
      speakReliable(text, "en", document.getElementById("btn-quiz-replay"));
    }

    window.answerQuiz = function(chosenOrigIdx) {
      if (quizAnswered) return;
      quizAnswered = true;

      const current = quizQuestions[quizIdx];
      const currentOrigIdx = VOCAB_DATA.findIndex(v => v.word === current.word);
      const isCorrect = chosenOrigIdx === currentOrigIdx;
      if (isCorrect) quizScore++;
      else quizMissed.push(current);

      document.getElementById("quiz-score").textContent = quizScore;

      document.querySelectorAll(".quiz-opt").forEach(b => {
        b.disabled = true;
        const idxVal = parseInt(b.dataset.origidx, 10);
        if (idxVal === currentOrigIdx) {
          b.classList.remove("border-slate-200", "bg-white");
          b.classList.add("border-emerald-500", "bg-emerald-50");
        } else if (idxVal === chosenOrigIdx && !isCorrect) {
          b.classList.remove("border-slate-200", "bg-white");
          b.classList.add("border-rose-500", "bg-rose-50");
        }
      });

      const fb = document.getElementById("quiz-feedback");
      fb.classList.remove("hidden", "bg-emerald-50", "border-emerald-200", "text-emerald-950", "bg-rose-50", "border-rose-200", "text-rose-950");
      fb.classList.add(isCorrect ? "bg-emerald-50" : "bg-rose-50", isCorrect ? "border-emerald-200" : "border-rose-200", isCorrect ? "text-emerald-950" : "text-rose-950");

      fb.innerHTML =
        '<div class="font-bold text-base mb-1">' +
          (isCorrect ? "✅ 回答正确！" : "❌ 回答有误 · 正确答案：") +
          '<span class="text-blue-900">' + current.word + '</span> ' +
          '<span class="ipa-text text-xs text-slate-500 ml-1">' + current.ipa + '</span> ' +
          '<span class="text-sm font-semibold ml-1">(' + escapeHtml(current.zh) + ')</span>' +
        '</div>' +
        '<p class="text-slate-700 leading-relaxed mt-1">' + escapeHtml(current.example) + '</p>' +
        '<p class="text-xs text-slate-500 mt-0.5">' + escapeHtml(current.exampleZh) + '</p>';

      const nextBtn = document.getElementById("btn-quiz-next");
      nextBtn.textContent = quizIdx === quizQuestions.length - 1 ? "查看测试结果 →" : "下一题 →";
      nextBtn.classList.remove("hidden");
    };

    function showQuizResult() {
      document.getElementById("quiz-active-screen").classList.add("hidden");
      document.getElementById("quiz-result-screen").classList.remove("hidden");

      const total = quizQuestions.length;
      const ratio = quizScore / total;
      document.getElementById("quiz-final-score").textContent = quizScore;
      document.getElementById("quiz-final-total").textContent = total;
      document.getElementById("quiz-final-comment").textContent =
        ratio === 1 ? "满分通关！这批核心词的听力反应已经非常扎实。" :
        ratio >= 0.8 ? "表现很棒！建议把错题再重测一遍，彻底巩固。" :
        "继续加油！建议开启顶部「全部连播（磨耳朵）」多听两遍再测。";

      const missedBox = document.getElementById("quiz-missed-box");
      const retryBtn = document.getElementById("btn-quiz-retry-missed");
      if (quizMissed.length > 0) {
        missedBox.classList.remove("hidden");
        retryBtn.classList.remove("hidden");
        document.getElementById("missed-count").textContent = quizMissed.length;
        document.getElementById("quiz-missed-list").innerHTML = quizMissed.map(m => {
          const origIdx = VOCAB_DATA.findIndex(v => v.word === m.word);
          return (
            '<div class="flex items-center justify-between gap-2 bg-white/80 rounded-lg px-3 py-2 border border-amber-100">' +
              '<div>' +
                '<strong class="text-slate-900">' + m.word + '</strong> ' +
                '<span class="text-xs ipa-text text-slate-400 ml-1">' + m.ipa + '</span> ' +
                '<span class="text-xs text-slate-600 ml-2">' + escapeHtml(m.zh) + '</span>' +
              '</div>' +
              '<button type="button" onclick="playItem(' + origIdx + ', \'word\', this)" class="px-2 py-1 rounded bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-semibold shrink-0">🔊</button>' +
            '</div>'
          );
        }).join("");
      } else {
        missedBox.classList.add("hidden");
        retryBtn.classList.add("hidden");
      }
    }

    // ==================== 9. 我的造句汇总模块 ====================
    function renderSentencesList() {
      const container = document.getElementById("sentences-list");
      container.innerHTML = VOCAB_DATA.map((item, idx) => {
        const s = state.sentences[item.word] || "";
        const filled = s.trim().length > 0;
        const valid = hasTargetWord(s, item);
        const numStr = String(item.id).padStart(2, "0");

        const statusBadge = (filled && valid)
          ? '<span class="px-2 py-0.5 text-[11px] rounded-full bg-emerald-100 text-emerald-700 font-semibold">✓ 已完成</span>'
          : (filled
              ? '<span class="px-2 py-0.5 text-[11px] rounded-full bg-amber-100 text-amber-700 font-semibold">未含目标词</span>'
              : '<span class="px-2 py-0.5 text-[11px] rounded-full bg-slate-100 text-slate-400 font-medium">未完成</span>');

        return (
          '<div class="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3">' +
            '<div class="flex-1">' +
              '<div class="flex flex-wrap items-center gap-2">' +
                '<span class="text-xs font-bold text-slate-400">#' + numStr + '</span>' +
                '<span class="font-extrabold text-slate-900">' + item.word + '</span>' +
                '<span class="text-xs text-slate-500">' + escapeHtml(item.zh) + '</span>' +
                statusBadge +
              '</div>' +
              (filled
                ? '<p class="text-sm text-slate-800 mt-1.5 leading-relaxed">' + escapeHtml(s) + '</p>'
                : '<p class="text-xs text-slate-400 italic mt-1.5">尚未造句，可在「词汇学习」卡片中补充</p>') +
            '</div>' +
            (filled
              ? '<button type="button" onclick="speakUserSentence(' + idx + ', this)" class="self-start shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-blue-800 text-xs font-medium transition"><span>🔊</span><span>朗读</span></button>'
              : '') +
          '</div>'
        );
      }).join("");
    }

    function copyTextToClipboard(text, successMsg) {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        showToast(successMsg);
      } catch (e) {
        showToast("复制失败，请手动选中复制");
      }
      document.body.removeChild(textarea);
    }

    function copyAllSentences() {
      const lines = ["【CELPIP CLB 7 Day " + DAY_META.day + "（" + DAY_META.theme + " · " + VOCAB_DATA.length + " 词）造句练习】"];
      let count = 0;
      VOCAB_DATA.forEach(item => {
        const s = (state.sentences[item.word] || "").trim();
        if (s) {
          lines.push(item.id + ". " + item.word + " (" + item.zh + "): " + s);
          count++;
        }
      });
      if (count === 0) {
        showToast("你还没有写任何造句哦，先去词汇卡片里练习吧！");
        return;
      }
      copyTextToClipboard(lines.join("\n"), "📋 已复制全部 " + count + " 条造句到剪贴板！");
    }

    // ==================== 10. 1280×720 HD 同步幻灯片渲染与 MP4/MP3 导出 ====================
    function getExportWords() {
      const scope = document.getElementById("exp-scope").value;
      if (scope === "pending") {
        const list = VOCAB_DATA.filter(v => !state.mastered[v.word]);
        return list.length > 0 ? list : VOCAB_DATA;
      }
      return VOCAB_DATA;
    }

    function syncCanvasToMode() {
      const mode = document.getElementById("exp-mode").value;
      if (mode === "passage_bilingual" || mode === "passage_en") {
        canvasState.scene = "passage";
        canvasState.sentenceIdx = 0;
        canvasState.totalSentences = PASSAGE_DATA.length;
        canvasState.stepKey = "en1";
      } else {
        canvasState.scene = "vocab";
        canvasState.wordIdx = 0;
        canvasState.totalWords = getExportWords().length;
        canvasState.stepKey = "word";
      }
      canvasState.activeWordIdx = -1;
      renderSlideOnCanvas();
    }

    function drawRoundedRect(ctx, x, y, w, h, r) {
      const radius = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.arcTo(x + w, y, x + w, y + h, radius);
      ctx.arcTo(x + w, y + h, x, y + h, radius);
      ctx.arcTo(x, y + h, x, y, radius);
      ctx.arcTo(x, y, x + w, y, radius);
      ctx.closePath();
    }

    function wrapCanvasLines(ctx, text, maxWidth, isCjk) {
      const units = isCjk ? Array.from(text) : text.split(/\s+/);
      const lines = [];
      let line = "";
      for (let i = 0; i < units.length; i++) {
        const u = units[i];
        const test = isCjk ? (line + u) : (line ? line + " " + u : u);
        if (ctx.measureText(test).width > maxWidth && line) {
          lines.push(line);
          line = u;
        } else {
          line = test;
        }
      }
      if (line) lines.push(line);
      return lines;
    }

    function drawKaraokeCanvasText(ctx, text, startX, startY, maxWidth, lineHeight, isActiveStep) {
      const words = text.trim().split(/\s+/);
      let cx = startX;
      let cy = startY;
      const spaceW = ctx.measureText(" ").width;

      words.forEach((word, wIdx) => {
        const wWidth = ctx.measureText(word).width;
        if (cx + wWidth > startX + maxWidth && cx > startX) {
          cx = startX;
          cy += lineHeight;
        }

        const isCurrent = isActiveStep && wIdx === canvasState.activeWordIdx;
        const isSpoken = isActiveStep && canvasState.activeWordIdx >= 0 && wIdx < canvasState.activeWordIdx;

        if (isCurrent) {
          ctx.fillStyle = "#2563EB";
          drawRoundedRect(ctx, cx - 6, cy - lineHeight + 10, wWidth + 12, lineHeight - 2, 8);
          ctx.fill();
          ctx.fillStyle = "#FFFFFF";
        } else if (isSpoken) {
          ctx.fillStyle = "#93C5FD";
        } else {
          ctx.fillStyle = isActiveStep ? "#F8FAFC" : "#CBD5E1";
        }

        ctx.fillText(word, cx, cy);
        cx += wWidth + spaceW;
      });
    }

    function renderSlideOnCanvas() {
      const canvas = document.getElementById("export-canvas");
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const W = 1280;
      const H = 720;

      if (canvasState.scene === "passage") {
        renderPassageSlideOnCanvas(ctx, W, H);
        return;
      }

      const words = getExportWords();
      const total = words.length || 13;
      const safeIdx = Math.min(canvasState.wordIdx, total - 1);
      const item = words[safeIdx] || VOCAB_DATA[0];
      const step = canvasState.stepKey;

      const bgGrad = ctx.createLinearGradient(0, 0, W, H);
      bgGrad.addColorStop(0, "#0F172A");
      bgGrad.addColorStop(1, "#1E293B");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // 顶部状态栏
      ctx.fillStyle = "#1E3A8A";
      drawRoundedRect(ctx, 48, 32, 236, 38, 19);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 17px Inter, 'PingFang SC', 'Microsoft YaHei', sans-serif";
      ctx.fillText("CELPIP CLB 7 · Day " + DAY_META.day + "", 70, 57);

      ctx.fillStyle = "#94A3B8";
      ctx.font = "500 17px 'PingFang SC', 'Microsoft YaHei', Inter, sans-serif";
      ctx.fillText("" + DAY_META.theme + "", 302, 57);

      const progText = String(safeIdx + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0");
      ctx.fillStyle = "#E2E8F0";
      ctx.font = "bold 20px Inter, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(progText, W - 48, 57);
      ctx.textAlign = "left";

      // 进度条
      ctx.fillStyle = "#334155";
      drawRoundedRect(ctx, 48, 84, W - 96, 8, 4);
      ctx.fill();
      ctx.fillStyle = "#3B82F6";
      drawRoundedRect(ctx, 48, 84, Math.max(24, ((safeIdx + 1) / total) * (W - 96)), 8, 4);
      ctx.fill();

      // 单词、词性与国际音标
      ctx.fillStyle = step === "word" ? "#60A5FA" : "#FFFFFF";
      ctx.font = "800 62px Inter, sans-serif";
      ctx.fillText(item.word, 48, 166);
      const wordW = ctx.measureText(item.word).width;

      const posX = 48 + wordW + 22;
      ctx.fillStyle = "rgba(37, 99, 235, 0.25)";
      const posBoxW = Math.max(92, ctx.measureText(item.pos).width + 36);
      drawRoundedRect(ctx, posX, 128, posBoxW, 42, 10);
      ctx.fill();
      ctx.strokeStyle = "#3B82F6";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = "#93C5FD";
      ctx.font = "bold 20px Inter, sans-serif";
      ctx.fillText(item.pos, posX + 16, 156);

      ctx.fillStyle = "#CBD5E1";
      ctx.font = "500 28px 'DejaVu Sans', 'Lucida Sans Unicode', 'Segoe UI', 'Noto Sans', Arial, sans-serif";
      ctx.fillText(item.ipa, posX + posBoxW + 20, 158);

      // 右侧波形条
      const bars = 7;
      const barBaseX = W - 150;
      const now = performance.now() / 140;
      for (let b = 0; b < bars; b++) {
        const h = canvasState.isAnimating ? 14 + Math.abs(Math.sin(now + b * 0.9)) * 34 : 12;
        ctx.fillStyle = canvasState.isAnimating ? "#38BDF8" : "#475569";
        drawRoundedRect(ctx, barBaseX + b * 14, 152 - h / 2, 8, h, 4);
        ctx.fill();
      }

      // 四步指示胶囊
      const stepsMeta = [
        { key: "word", label: "1. 单词读音" },
        { key: "zh", label: "2. 中文意思" },
        { key: "enDef", label: "3. 英文意思" },
        { key: "example", label: "4. 场景例句" }
      ];
      let pillX = 48;
      stepsMeta.forEach(s => {
        const active = step === s.key;
        ctx.fillStyle = active ? "#2563EB" : "#1E293B";
        drawRoundedRect(ctx, pillX, 196, 178, 38, 19);
        ctx.fill();
        ctx.strokeStyle = active ? "#60A5FA" : "#334155";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = active ? "#FFFFFF" : "#94A3B8";
        ctx.font = active ? "bold 17px Inter, 'PingFang SC', sans-serif" : "600 17px Inter, 'PingFang SC', sans-serif";
        ctx.fillText(s.label, pillX + 28, 221);
        pillX += 196;
      });

      const drawCard = (y, h, tag, isActive, drawBodyFn) => {
        ctx.save();
        if (isActive) {
          ctx.shadowColor = "rgba(37, 99, 235, 0.32)";
          ctx.shadowBlur = 22;
        }
        ctx.fillStyle = isActive ? "#1E293B" : "rgba(30, 41, 59, 0.65)";
        drawRoundedRect(ctx, 48, y, W - 96, h, 18);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = isActive ? "#3B82F6" : "#334155";
        ctx.lineWidth = isActive ? 3 : 1.5;
        drawRoundedRect(ctx, 48, y, W - 96, h, 18);
        ctx.stroke();

        ctx.fillStyle = isActive ? "#3B82F6" : "#334155";
        drawRoundedRect(ctx, 74, y + 18, 114, 30, 8);
        ctx.fill();
        ctx.fillStyle = isActive ? "#FFFFFF" : "#CBD5E1";
        ctx.font = "bold 16px Inter, 'PingFang SC', sans-serif";
        ctx.fillText(tag, 92, y + 39);

        drawBodyFn(y);
      };

      drawCard(254, 102, "中文释义", step === "zh", (y) => {
        ctx.fillStyle = step === "zh" ? "#FFFFFF" : "#E2E8F0";
        ctx.font = "bold 32px 'PingFang SC', 'Microsoft YaHei', Inter, sans-serif";
        ctx.fillText(item.zh, 214, y + 62);
      });

      drawCard(374, 130, "英文释义", step === "enDef", (y) => {
        ctx.font = "600 24px Inter, sans-serif";
        drawKaraokeCanvasText(ctx, item.en, 214, y + 48, W - 286, 36, step === "enDef");
      });

      drawCard(522, 164, "场景例句", step === "example", (y) => {
        ctx.font = "600 24px Inter, sans-serif";
        drawKaraokeCanvasText(ctx, item.example, 214, y + 44, W - 286, 34, step === "example");

        ctx.fillStyle = "#94A3B8";
        ctx.font = "500 20px 'PingFang SC', 'Microsoft YaHei', Inter, sans-serif";
        const zhLines = wrapCanvasLines(ctx, item.exampleZh, W - 286, true);
        zhLines.slice(0, 2).forEach((line, li) => {
          ctx.fillText(line, 214, y + 116 + li * 28);
        });
      });
    }

    function renderPassageSlideOnCanvas(ctx, W, H) {
      const total = PASSAGE_DATA.length;
      const safeIdx = Math.min(canvasState.sentenceIdx, total - 1);
      const sent = PASSAGE_DATA[safeIdx] || PASSAGE_DATA[0];
      const step = canvasState.stepKey;
      const mode = document.getElementById("exp-mode").value;
      const isBilingual = mode !== "passage_en";

      const bgGrad = ctx.createLinearGradient(0, 0, W, H);
      bgGrad.addColorStop(0, "#0F172A");
      bgGrad.addColorStop(1, "#172554");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = "#2563EB";
      drawRoundedRect(ctx, 48, 32, 270, 38, 19);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 17px Inter, 'PingFang SC', 'Microsoft YaHei', sans-serif";
      ctx.fillText("CELPIP Day " + DAY_META.day + " · 场景短文精读", 68, 57);

      ctx.fillStyle = "#93C5FD";
      ctx.font = "600 17px Inter, sans-serif";
      ctx.fillText(PASSAGE_TITLE, 336, 57);

      const progText = "句 " + String(safeIdx + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0");
      ctx.fillStyle = "#E2E8F0";
      ctx.font = "bold 20px Inter, 'PingFang SC', sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(progText, W - 48, 57);
      ctx.textAlign = "left";

      ctx.fillStyle = "#1E293B";
      drawRoundedRect(ctx, 48, 84, W - 96, 8, 4);
      ctx.fill();
      ctx.fillStyle = "#38BDF8";
      drawRoundedRect(ctx, 48, 84, Math.max(24, ((safeIdx + 1) / total) * (W - 96)), 8, 4);
      ctx.fill();

      const stepsMeta = isBilingual
        ? [
            { key: "en1", label: "1. 英文原句示范" },
            { key: "zh", label: "2. 中文句意解析" },
            { key: "en2", label: "3. 英文跟读巩固" }
          ]
        : [
            { key: "en1", label: "1. 英文原句同步带读" }
          ];
      let pillX = 48;
      stepsMeta.forEach(s => {
        const active = step === s.key;
        const pw = isBilingual ? 215 : 245;
        ctx.fillStyle = active ? "#2563EB" : "#1E293B";
        drawRoundedRect(ctx, pillX, 114, pw, 38, 19);
        ctx.fill();
        ctx.strokeStyle = active ? "#60A5FA" : "#334155";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = active ? "#FFFFFF" : "#94A3B8";
        ctx.font = active ? "bold 17px Inter, 'PingFang SC', sans-serif" : "600 17px Inter, 'PingFang SC', sans-serif";
        ctx.fillText(s.label, pillX + 24, 139);
        pillX += pw + 16;
      });

      const bars = 7;
      const barBaseX = W - 150;
      const now = performance.now() / 140;
      for (let b = 0; b < bars; b++) {
        const h = canvasState.isAnimating ? 14 + Math.abs(Math.sin(now + b * 0.9)) * 32 : 12;
        ctx.fillStyle = canvasState.isAnimating ? "#38BDF8" : "#475569";
        drawRoundedRect(ctx, barBaseX + b * 14, 133 - h / 2, 8, h, 4);
        ctx.fill();
      }

      // 英文主句大卡片
      const isEnActive = (step === "en1" || step === "en2");
      ctx.save();
      if (isEnActive) {
        ctx.shadowColor = "rgba(56, 189, 248, 0.3)";
        ctx.shadowBlur = 24;
      }
      ctx.fillStyle = isEnActive ? "#1E293B" : "rgba(30, 41, 59, 0.7)";
      drawRoundedRect(ctx, 48, 174, W - 96, 210, 20);
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = isEnActive ? "#38BDF8" : "#334155";
      ctx.lineWidth = isEnActive ? 3 : 1.5;
      drawRoundedRect(ctx, 48, 174, W - 96, 210, 20);
      ctx.stroke();

      ctx.font = "700 32px Inter, sans-serif";
      drawKaraokeCanvasText(ctx, sent.en, 82, 236, W - 164, 46, isEnActive);

      // 中文译文卡片
      const isZhActive = (step === "zh");
      ctx.fillStyle = isZhActive ? "#1E293B" : "rgba(30, 41, 59, 0.65)";
      drawRoundedRect(ctx, 48, 404, W - 96, 120, 18);
      ctx.fill();
      ctx.strokeStyle = isZhActive ? "#3B82F6" : "#334155";
      ctx.lineWidth = isZhActive ? 3 : 1.5;
      drawRoundedRect(ctx, 48, 404, W - 96, 120, 18);
      ctx.stroke();

      ctx.fillStyle = isZhActive ? "#3B82F6" : "#334155";
      drawRoundedRect(ctx, 74, 424, 114, 30, 8);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 16px Inter, 'PingFang SC', sans-serif";
      ctx.fillText("中文译文", 92, 445);

      ctx.fillStyle = isZhActive ? "#FFFFFF" : "#CBD5E1";
      ctx.font = "600 26px 'PingFang SC', 'Microsoft YaHei', Inter, sans-serif";
      const zhLines = wrapCanvasLines(ctx, sent.zh, W - 260, true);
      zhLines.slice(0, 2).forEach((line, li) => {
        ctx.fillText(line, 210, 452 + li * 36);
      });

      // 底部本句核心目标词卡片
      ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
      drawRoundedRect(ctx, 48, 544, W - 96, 136, 18);
      ctx.fill();
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 1.5;
      drawRoundedRect(ctx, 48, 544, W - 96, 136, 18);
      ctx.stroke();

      ctx.fillStyle = "#94A3B8";
      ctx.font = "bold 16px Inter, 'PingFang SC', sans-serif";
      ctx.fillText("本句核心词汇：", 74, 576);

      if (!sent.words || sent.words.length === 0) {
        ctx.fillStyle = "#64748B";
        ctx.font = "500 20px 'PingFang SC', 'Microsoft YaHei', sans-serif";
        ctx.fillText("本句为语境衔接句（无新增目标词）", 74, 626);
        return;
      }

      let cardX = 74;
      const boxW = Math.min(540, Math.floor((W - 170) / Math.max(1, sent.words.length)));
      sent.words.forEach(w => {
        const vItem = VOCAB_DATA.find(v => v.word === w);
        if (!vItem) return;
        ctx.fillStyle = "#1E293B";
        drawRoundedRect(ctx, cardX, 592, boxW, 70, 12);
        ctx.fill();
        ctx.strokeStyle = "#475569";
        ctx.lineWidth = 1;
        drawRoundedRect(ctx, cardX, 592, boxW, 70, 12);
        ctx.stroke();

        ctx.fillStyle = "#60A5FA";
        ctx.font = "800 22px Inter, sans-serif";
        ctx.fillText(vItem.word, cardX + 16, 622);
        const ww = ctx.measureText(vItem.word).width;

        ctx.fillStyle = "#CBD5E1";
        ctx.font = "500 18px 'DejaVu Sans', 'Lucida Sans Unicode', 'Segoe UI', 'Noto Sans', Arial, sans-serif";
        ctx.fillText(vItem.ipa, cardX + 26 + ww, 622);

        ctx.fillStyle = "#E2E8F0";
        ctx.font = "600 18px 'PingFang SC', 'Microsoft YaHei', sans-serif";
        ctx.fillText(vItem.pos + " " + vItem.zh, cardX + 16, 650);

        cardX += boxW + 20;
      });
    }

    function startCanvasRenderLoop() {
      canvasState.isAnimating = true;
      const loop = () => {
        renderSlideOnCanvas();
        if (canvasState.isAnimating) {
          canvasRafId = requestAnimationFrame(loop);
        }
      };
      canvasRafId = requestAnimationFrame(loop);
    }

    function stopCanvasRenderLoop() {
      canvasState.isAnimating = false;
      if (canvasRafId) {
        cancelAnimationFrame(canvasRafId);
        canvasRafId = null;
      }
      renderSlideOnCanvas();
    }

    function getBestVideoMimeType() {
      if (typeof MediaRecorder === "undefined" || !MediaRecorder.isTypeSupported) {
        return { mimeType: "", ext: "webm" };
      }
      const candidates = [
        { mimeType: "video/mp4;codecs=avc1,mp4a.40.2", ext: "mp4" },
        { mimeType: "video/mp4", ext: "mp4" },
        { mimeType: "video/webm;codecs=vp9,opus", ext: "webm" },
        { mimeType: "video/webm;codecs=vp8,opus", ext: "webm" },
        { mimeType: "video/webm", ext: "webm" }
      ];
      for (const c of candidates) {
        if (MediaRecorder.isTypeSupported(c.mimeType)) return c;
      }
      return { mimeType: "", ext: "webm" };
    }

    function triggerBlobDownload(blob, filename) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    }

    async function runExportSequence(myToken, isActiveFn, onProgressFn) {
      const mode = document.getElementById("exp-mode").value;
      const repeat = parseInt(document.getElementById("exp-repeat").value, 10) || 2;
      const rate = parseFloat(document.getElementById("exp-rate").value) || 1.0;
      const pauseMs = parseInt(document.getElementById("exp-pause").value, 10) || 1000;

      const doVocab = (mode === "vocab" || mode === "full_course");
      const doPassage = (mode === "passage_bilingual" || mode === "passage_en" || mode === "full_course");
      const passageMode = (mode === "passage_en") ? "en" : "bi";

      const words = doVocab ? getExportWords() : [];
      const sentences = doPassage ? PASSAGE_DATA : [];
      const totalUnits = words.length + sentences.length;
      let doneUnits = 0;

      if (doVocab) {
        canvasState.scene = "vocab";
        canvasState.totalWords = words.length;
        for (let i = 0; i < words.length; i++) {
          if (!isActiveFn() || myToken !== sequenceToken) return;
          const item = words[i];
          const origIdx = VOCAB_DATA.findIndex(v => v.word === item.word);
          canvasState.wordIdx = i;
          canvasState.activeWordIdx = -1;

          await playCardFourSteps(origIdx, myToken, repeat, rate, pauseMs, null, (stepKey) => {
            canvasState.stepKey = stepKey;
            canvasState.activeWordIdx = -1;
            const subMap = { word: 0, zh: 0.25, enDef: 0.5, example: 0.75 };
            const pct = Math.round(((doneUnits + (subMap[stepKey] || 0)) / totalUnits) * 100);
            onProgressFn("词汇 " + (i + 1) + "/" + words.length + ": " + item.word, pct);
          });
          doneUnits++;
          if (!isActiveFn() || myToken !== sequenceToken) return;
          await sleep(pauseMs + 250);
        }
      }

      if (doPassage) {
        canvasState.scene = "passage";
        canvasState.totalSentences = sentences.length;
        for (let i = 0; i < sentences.length; i++) {
          if (!isActiveFn() || myToken !== sequenceToken) return;
          canvasState.sentenceIdx = i;
          canvasState.activeWordIdx = -1;

          await playPassageSentenceCore(i, myToken, passageMode, rate, pauseMs, null, (stepKey) => {
            canvasState.stepKey = stepKey;
            canvasState.activeWordIdx = -1;
            const subMap = { en1: 0, zh: 0.35, en2: 0.7 };
            const pct = Math.round(((doneUnits + (subMap[stepKey] || 0)) / totalUnits) * 100);
            onProgressFn("短文带读 第 " + (i + 1) + "/" + sentences.length + " 句", pct);
          });
          doneUnits++;
          if (!isActiveFn() || myToken !== sequenceToken) return;
          await sleep(pauseMs + 250);
        }
      }
    }

    async function togglePreviewVideo() {
      if (isPreviewingVideo) {
        isPreviewingVideo = false;
        stopAllAudio();
        stopCanvasRenderLoop();
        document.getElementById("preview-video-icon").textContent = "👁️";
        document.getElementById("preview-video-text").textContent = "预览同步画面";
        return;
      }

      if (isRecordingExport) {
        showToast("正在录制导出中，请先停止录制");
        return;
      }

      if (document.fonts && document.fonts.ready) {
        try { await document.fonts.ready; } catch (e) {}
      }

      stopAllAudio();
      isPreviewingVideo = true;
      document.getElementById("preview-video-icon").textContent = "⏹";
      document.getElementById("preview-video-text").textContent = "停止预览";

      const myToken = ++sequenceToken;
      startCanvasRenderLoop();

      await runExportSequence(myToken, () => isPreviewingVideo, () => {});

      if (isPreviewingVideo && myToken === sequenceToken) {
        isPreviewingVideo = false;
        stopCanvasRenderLoop();
        document.getElementById("preview-video-icon").textContent = "👁️";
        document.getElementById("preview-video-text").textContent = "预览同步画面";
        showToast("同步画面预览结束");
      }
    }

    async function startBrowserMp4Recording() {
      const errBox = document.getElementById("rec-error-box");
      const progBox = document.getElementById("rec-progress-box");
      const statusEl = document.getElementById("rec-status-text");
      const pctEl = document.getElementById("rec-percent");
      const barEl = document.getElementById("rec-progress-bar");

      errBox.classList.add("hidden");
      if (isPreviewingVideo) await togglePreviewVideo();
      stopAllAudio();

      if (document.fonts && document.fonts.ready) {
        try { await document.fonts.ready; } catch (e) {}
      }

      if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
        errBox.innerHTML = "当前浏览器或在线预览沙盒不支持标签页音频捕获。请将本 HTML 保存到本地并用 Chrome/Edge 打开，或直接切换到右侧 <strong>「⚡ 本地 / WSL / Colab 一键生成 1080p MP4 或 MP3 脚本」</strong> 标签页。";
        errBox.classList.remove("hidden");
        return;
      }

      try {
        recTabStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
      } catch (err) {
        errBox.innerHTML = "无法获取标签页音频权限（" + escapeHtml(err.name || "NotAllowedError") + "）。<br>提示：如果在在线预览窗口中受限，请将本页面保存为本地 HTML 用 Chrome/Edge 打开，或直接使用右侧 <strong>「⚡ 本地 / WSL / Colab 一键生成 1080p MP4 或 MP3 脚本」</strong>。";
        errBox.classList.remove("hidden");
        return;
      }

      const audioTracks = recTabStream.getAudioTracks();
      if (!audioTracks || audioTracks.length === 0) {
        recTabStream.getTracks().forEach(t => t.stop());
        errBox.innerHTML = "未检测到音频轨道！请在弹窗中选择「当前标签页」并务必勾选左下角 <strong>「分享标签页音频 (Share tab audio)」</strong> 后重试。";
        errBox.classList.remove("hidden");
        return;
      }

      recTabStream.getVideoTracks().forEach(t => t.stop());

      const canvas = document.getElementById("export-canvas");
      const canvasStream = canvas.captureStream(30);
      recCombinedStream = new MediaStream([
        ...canvasStream.getVideoTracks(),
        ...audioTracks
      ]);

      const chosenFormat = getBestVideoMimeType();
      recMimeType = chosenFormat.mimeType || "video/mp4";
      recFileExt = chosenFormat.ext || "mp4";
      recordedChunks = [];

      try {
        mediaRecorder = chosenFormat.mimeType
          ? new MediaRecorder(recCombinedStream, { mimeType: chosenFormat.mimeType, videoBitsPerSecond: 3500000 })
          : new MediaRecorder(recCombinedStream);
      } catch (e) {
        mediaRecorder = new MediaRecorder(recCombinedStream);
        recMimeType = mediaRecorder.mimeType || "video/webm";
        recFileExt = recMimeType.includes("mp4") ? "mp4" : "webm";
      }

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) recordedChunks.push(e.data);
      };

      isRecordingExport = true;
      mediaRecorder.start(500);
      startCanvasRenderLoop();

      document.getElementById("btn-start-record").classList.add("hidden");
      document.getElementById("btn-stop-record").classList.remove("hidden");
      progBox.classList.remove("hidden");

      const myToken = ++sequenceToken;
      await runExportSequence(myToken, () => isRecordingExport, (label, pct) => {
        statusEl.textContent = "正在录制 " + label + "...";
        pctEl.textContent = pct + "%";
        barEl.style.width = pct + "%";
      });

      if (isRecordingExport) {
        barEl.style.width = "100%";
        pctEl.textContent = "100%";
        statusEl.textContent = "录制完成，正在封装下载视频...";
        await finishAndDownloadRecording();
      }
    }

    async function finishAndDownloadRecording() {
      isRecordingExport = false;
      sequenceToken++;
      stopKaraokeTimer();
      stopCanvasRenderLoop();

      if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
      if (currentOnlineAudio) { try { currentOnlineAudio.pause(); } catch (e) {} currentOnlineAudio = null; }

      if (mediaRecorder && mediaRecorder.state !== "inactive") {
        await new Promise(resolve => {
          mediaRecorder.onstop = resolve;
          try { mediaRecorder.stop(); } catch (e) { resolve(); }
        });
      }

      if (recCombinedStream) { recCombinedStream.getTracks().forEach(t => t.stop()); recCombinedStream = null; }
      if (recTabStream) { recTabStream.getTracks().forEach(t => t.stop()); recTabStream = null; }

      document.getElementById("btn-start-record").classList.remove("hidden");
      document.getElementById("btn-stop-record").classList.add("hidden");

      if (recordedChunks.length === 0) {
        showToast("没有录到有效视频数据");
        return;
      }

      const mode = document.getElementById("exp-mode").value;
      const prefix = mode.startsWith("passage")
        ? "CELPIP_Day" + DAY_META.day + "_Passage_Sync"
        : (mode === "full_course" ? "CELPIP_Day" + DAY_META.day + "_Full_Course" : "CELPIP_Day" + DAY_META.day + "_Sync");
      const filename = prefix + "." + recFileExt;
      const blob = new Blob(recordedChunks, { type: recMimeType });
      triggerBlobDownload(blob, filename);

      const statusEl = document.getElementById("rec-status-text");
      statusEl.textContent = "✅ 视频封装完成，已开始下载 " + filename;
      showToast("🎬 已导出同步带读视频 " + filename + "！");
    }

    // ==================== 11. Python 脚本生成 ====================
    function downloadPythonScript(kind) {
      const mode = document.getElementById("exp-mode").value;
      const words = getExportWords();
      const repeat = parseInt(document.getElementById("exp-repeat").value, 10) || 2;
      const rateVal = parseFloat(document.getElementById("exp-rate").value) || 1.0;
      const pauseMs = parseInt(document.getElementById("exp-pause").value, 10) || 1000;
      const caVoice = document.getElementById("py-ca-voice").value || "en-CA-LiamNeural";
      const ratePct = Math.round((rateVal - 1.0) * 100);
      const rateStr = (ratePct >= 0 ? "+" : "") + ratePct + "%";

      const pyVocab = words.map(w => ({
        word: w.word,
        pos: w.pos,
        ipa: w.ipa,
        zh: w.zh,
        en: w.en,
        example: w.example,
        exampleZh: w.exampleZh
      }));

      const pyPassage = PASSAGE_DATA.map(s => ({
        id: s.id,
        en: s.en,
        zh: s.zh,
        words: s.words
      }));

      const fileStem = mode.startsWith("passage")
        ? "CELPIP_Day" + DAY_META.day + "_Passage_Sync"
        : (mode === "full_course" ? "CELPIP_Day" + DAY_META.day + "_Full_Course" : "CELPIP_Day" + DAY_META.day + "_" + VOCAB_DATA.length + "Words");

      if (kind === "mp3") {
        const mp3Lines = [
          "#!/usr/bin/env python3",
          "# -*- coding: utf-8 -*-",
          "import asyncio",
          "import edge_tts",
          "",
          "EXPORT_MODE = " + JSON.stringify(mode),
          "EN_VOICE = " + JSON.stringify(caVoice),
          "ZH_VOICE = \"zh-CN-XiaoxiaoNeural\"",
          "RATE = " + JSON.stringify(rateStr),
          "WORD_REPEAT = " + repeat,
          "PAUSE_SECONDS = " + (pauseMs / 1000).toFixed(2),
          "OUTPUT_MP3 = " + JSON.stringify(fileStem + ".mp3"),
          "",
          "VOCAB = " + JSON.stringify(pyVocab, null, 2),
          "PASSAGE = " + JSON.stringify(pyPassage, null, 2),
          "",
          "SILENT_MP3_FRAME = bytes([0xFF, 0xF3, 0x64, 0xC4]) + bytes(140)",
          "",
          "def make_silence(seconds: float) -> bytes:",
          "    return SILENT_MP3_FRAME * max(1, int(seconds / 0.024))",
          "",
          "async def tts_bytes(text: str, voice: str) -> bytes:",
          "    comm = edge_tts.Communicate(text=text, voice=voice, rate=RATE)",
          "    chunks = []",
          "    async for chunk in comm.stream():",
          "        if chunk[\"type\"] == \"audio\":",
          "            chunks.append(chunk[\"data\"])",
          "    return b\"\".join(chunks)",
          "",
          "async def main():",
          "    short_pause = make_silence(min(PAUSE_SECONDS, 0.55))",
          "    step_pause = make_silence(PAUSE_SECONDS)",
          "    unit_gap = make_silence(PAUSE_SECONDS + 0.5)",
          "    out = bytearray()",
          "",
          "    do_vocab = EXPORT_MODE in (\"vocab\", \"full_course\")",
          "    do_passage = EXPORT_MODE in (\"passage_bilingual\", \"passage_en\", \"full_course\")",
          "    passage_bi = EXPORT_MODE != \"passage_en\"",
          "",
          "    if do_vocab:",
          "        for idx, item in enumerate(VOCAB, 1):",
          "            print(f\"[词汇 {idx}/{len(VOCAB)}] 合成: {item['word']} ...\")",
          "            w_audio = await tts_bytes(item[\"word\"], EN_VOICE)",
          "            for r in range(WORD_REPEAT):",
          "                out.extend(w_audio)",
          "                if r < WORD_REPEAT - 1:",
          "                    out.extend(short_pause)",
          "            out.extend(step_pause)",
          "            out.extend(await tts_bytes(item[\"zh\"], ZH_VOICE))",
          "            out.extend(step_pause)",
          "            out.extend(await tts_bytes(item[\"en\"], EN_VOICE))",
          "            out.extend(step_pause)",
          "            out.extend(await tts_bytes(item[\"example\"], EN_VOICE))",
          "            out.extend(unit_gap)",
          "",
          "    if do_passage:",
          "        for idx, sent in enumerate(PASSAGE, 1):",
          "            print(f\"[短文带读 {idx}/{len(PASSAGE)}] 合成第 {sent['id']} 句 ...\")",
          "            en_audio = await tts_bytes(sent[\"en\"], EN_VOICE)",
          "            out.extend(en_audio)",
          "            if passage_bi:",
          "                out.extend(step_pause)",
          "                out.extend(await tts_bytes(sent[\"zh\"], ZH_VOICE))",
          "                out.extend(step_pause)",
          "                out.extend(en_audio)",
          "            out.extend(unit_gap)",
          "",
          "    with open(OUTPUT_MP3, \"wb\") as f:",
          "        f.write(out)",
          "    print(chr(10) + f\"✅ 音频生成完成！已保存为: {OUTPUT_MP3}\")",
          "",
          "if __name__ == \"__main__\":",
          "    asyncio.run(main())"
        ];
        const blob = new Blob([mp3Lines.join("\n")], { type: "text/x-python;charset=utf-8" });
        triggerBlobDownload(blob, "generate_day" + DAY_META.day + "_mp3.py");
        showToast("⬇️ 已下载 generate_day" + DAY_META.day + "_mp3.py");
        return;
      }

      const mp4Lines = [
        "#!/usr/bin/env python3",
        "# -*- coding: utf-8 -*-",
        "import asyncio",
        "import os",
        "import shutil",
        "import subprocess",
        "import tempfile",
        "import edge_tts",
        "from PIL import Image, ImageDraw, ImageFont",
        "",
        "EXPORT_MODE = " + JSON.stringify(mode),
        "EN_VOICE = " + JSON.stringify(caVoice),
        "ZH_VOICE = \"zh-CN-XiaoxiaoNeural\"",
        "RATE = " + JSON.stringify(rateStr),
        "WORD_REPEAT = " + repeat,
        "PAUSE_SECONDS = " + (pauseMs / 1000).toFixed(2),
        "OUTPUT_MP4 = " + JSON.stringify(fileStem + ".mp4"),
        "",
        "VOCAB = " + JSON.stringify(pyVocab, null, 2),
        "VOCAB_MAP = {v[\"word\"]: v for v in VOCAB}",
        "PASSAGE = " + JSON.stringify(pyPassage, null, 2),
        "",
        "IPA_FONT_CANDIDATES = [",
        "    \"/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf\",",
        "    \"/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf\",",
        "    \"/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf\",",
        "    \"/mnt/c/Windows/Fonts/segoeui.ttf\",",
        "    \"/mnt/c/Windows/Fonts/arial.ttf\",",
        "    \"C:/Windows/Fonts/segoeui.ttf\",",
        "    \"C:/Windows/Fonts/arial.ttf\",",
        "    \"/System/Library/Fonts/Supplemental/Arial Unicode.ttf\",",
        "    \"/System/Library/Fonts/LucidaGrande.ttc\",",
        "]",
        "",
        "ZH_FONT_CANDIDATES = [",
        "    \"/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc\",",
        "    \"/usr/share/fonts/opentype/noto/NotoSansSC-Regular.otf\",",
        "    \"/usr/share/fonts/truetype/noto/NotoSansCJK-Regular.ttc\",",
        "    \"/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc\",",
        "    \"/mnt/c/Windows/Fonts/msyh.ttc\",",
        "    \"/mnt/c/Windows/Fonts/simhei.ttf\",",
        "    \"C:/Windows/Fonts/msyh.ttc\",",
        "    \"/System/Library/Fonts/PingFang.ttc\",",
        "]",
        "",
        "def load_font_from_list(candidates: list, size: int):",
        "    for path in candidates:",
        "        if os.path.exists(path):",
        "            try:",
        "                return ImageFont.truetype(path, size=size)",
        "            except Exception:",
        "                pass",
        "    return ImageFont.load_default()",
        "",
        "def has_glyph(font, ch: str) -> bool:",
        "    if ch.isspace():",
        "        return True",
        "    try:",
        "        bbox = font.getmask(ch).getbbox()",
        "        return bbox is not None and (bbox[2] > bbox[0]) and (bbox[3] > bbox[1])",
        "    except Exception:",
        "        return False",
        "",
        "def measure_smart_text(draw, text: str, primary_font, fallback_font) -> float:",
        "    total_w = 0.0",
        "    for ch in text:",
        "        f = primary_font if has_glyph(primary_font, ch) else fallback_font",
        "        total_w += draw.textlength(ch, font=f)",
        "    return total_w",
        "",
        "def draw_smart_text(draw, xy, text: str, primary_font, fallback_font, fill, anchor=None):",
        "    x, y = xy",
        "    if anchor and \"r\" in anchor:",
        "        x -= measure_smart_text(draw, text, primary_font, fallback_font)",
        "    elif anchor and \"m\" in anchor:",
        "        x -= measure_smart_text(draw, text, primary_font, fallback_font) / 2.0",
        "",
        "    runs = []",
        "    cur_font = None",
        "    cur_buf = []",
        "    for ch in text:",
        "        f = primary_font if has_glyph(primary_font, ch) else fallback_font",
        "        if f is cur_font:",
        "            cur_buf.append(ch)",
        "        else:",
        "            if cur_buf:",
        "                runs.append((cur_font, \"\".join(cur_buf)))",
        "            cur_font = f",
        "            cur_buf = [ch]",
        "    if cur_buf:",
        "        runs.append((cur_font, \"\".join(cur_buf)))",
        "",
        "    cursor_x = x",
        "    for f, segment in runs:",
        "        draw.text((cursor_x, y), segment, fill=fill, font=f)",
        "        cursor_x += draw.textlength(segment, font=f)",
        "",
        "FONT_BADGE = load_font_from_list(ZH_FONT_CANDIDATES, 26)",
        "FONT_WORD = load_font_from_list(IPA_FONT_CANDIDATES, 92)",
        "FONT_POS = load_font_from_list(IPA_FONT_CANDIDATES, 32)",
        "FONT_IPA = load_font_from_list(IPA_FONT_CANDIDATES, 40)",
        "FONT_IPA_SM = load_font_from_list(IPA_FONT_CANDIDATES, 26)",
        "FONT_PILL = load_font_from_list(ZH_FONT_CANDIDATES, 25)",
        "FONT_CARD_TAG = load_font_from_list(ZH_FONT_CANDIDATES, 24)",
        "FONT_ZH_MAIN = load_font_from_list(ZH_FONT_CANDIDATES, 48)",
        "FONT_EN_BODY = load_font_from_list(IPA_FONT_CANDIDATES, 34)",
        "FONT_EN_ARTICLE = load_font_from_list(IPA_FONT_CANDIDATES, 44)",
        "FONT_ZH_ARTICLE = load_font_from_list(ZH_FONT_CANDIDATES, 38)",
        "FONT_ZH_SUB = load_font_from_list(ZH_FONT_CANDIDATES, 28)",
        "",
        "def wrap_lines(draw, text: str, primary_font, fallback_font, max_w: int, is_cjk: bool = False):",
        "    units = list(text) if is_cjk else text.split()",
        "    lines = []",
        "    cur = \"\"",
        "    for u in units:",
        "        test = (cur + u) if is_cjk else (f\"{cur} {u}\".strip())",
        "        if measure_smart_text(draw, test, primary_font, fallback_font) > max_w and cur:",
        "            lines.append(cur)",
        "            cur = u",
        "        else:",
        "            cur = test",
        "    if cur:",
        "        lines.append(cur)",
        "    return lines",
        "",
        "def render_vocab_slide(item: dict, idx: int, total: int, active_step: str, out_png: str):",
        "    W, H = 1920, 1080",
        "    img = Image.new(\"RGB\", (W, H), \"#0F172A\")",
        "    draw = ImageDraw.Draw(img)",
        "",
        "    draw.rounded_rectangle([72, 48, 410, 104], radius=28, fill=\"#1E3A8A\")",
        "    draw_smart_text(draw, (102, 61), \"CELPIP CLB 7 · Day " + DAY_META.day + "\", FONT_BADGE, FONT_IPA, fill=\"#FFFFFF\")",
        "    draw_smart_text(draw, (440, 61), \"" + DAY_META.theme + "\", FONT_BADGE, FONT_IPA, fill=\"#94A3B8\")",
        "",
        "    prog_str = f\"{idx:02d} / {total:02d}\"",
        "    draw_smart_text(draw, (W - 72, 61), prog_str, FONT_IPA, FONT_BADGE, fill=\"#E2E8F0\", anchor=\"ra\")",
        "",
        "    draw.rounded_rectangle([72, 124, W - 72, 136], radius=6, fill=\"#334155\")",
        "    fill_w = max(36, int((idx / total) * (W - 144)))",
        "    draw.rounded_rectangle([72, 124, 72 + fill_w, 136], radius=6, fill=\"#3B82F6\")",
        "",
        "    word_color = \"#60A5FA\" if active_step == \"word\" else \"#FFFFFF\"",
        "    draw_smart_text(draw, (72, 165), item[\"word\"], FONT_WORD, FONT_ZH_MAIN, fill=word_color)",
        "    word_w = measure_smart_text(draw, item[\"word\"], FONT_WORD, FONT_ZH_MAIN)",
        "    pos_x = 72 + word_w + 32",
        "    pos_w = max(130, int(measure_smart_text(draw, item[\"pos\"], FONT_POS, FONT_BADGE)) + 48)",
        "",
        "    draw.rounded_rectangle([pos_x, 190, pos_x + pos_w, 248], radius=14, fill=\"#1E3A8A\", outline=\"#3B82F6\", width=2)",
        "    draw_smart_text(draw, (pos_x + 24, 201), item[\"pos\"], FONT_POS, FONT_BADGE, fill=\"#93C5FD\")",
        "    draw_smart_text(draw, (pos_x + pos_w + 26, 196), item[\"ipa\"], FONT_IPA, FONT_ZH_MAIN, fill=\"#CBD5E1\")",
        "",
        "    steps = [(\"word\", \"1. 单词读音\"), (\"zh\", \"2. 中文意思\"), (\"enDef\", \"3. 英文意思\"), (\"example\", \"4. 场景例句\")]",
        "    px = 72",
        "    for key, label in steps:",
        "        is_act = (key == active_step)",
        "        draw.rounded_rectangle([px, 290, px + 260, 346], radius=28, fill=\"#2563EB\" if is_act else \"#1E293B\", outline=\"#60A5FA\" if is_act else \"#334155\", width=2)",
        "        draw_smart_text(draw, (px + 38, 304), label, FONT_PILL, FONT_IPA, fill=\"#FFFFFF\" if is_act else \"#94A3B8\")",
        "        px += 284",
        "",
        "    def draw_card(y: int, h: int, tag: str, is_act: bool):",
        "        draw.rounded_rectangle([72, y, W - 72, y + h], radius=24, fill=\"#1E293B\" if is_act else \"#151F32\", outline=\"#3B82F6\" if is_act else \"#334155\", width=4 if is_act else 2)",
        "        draw.rounded_rectangle([106, y + 26, 274, y + 72], radius=12, fill=\"#3B82F6\" if is_act else \"#334155\")",
        "        draw_smart_text(draw, (128, y + 35), tag, FONT_CARD_TAG, FONT_IPA, fill=\"#FFFFFF\" if is_act else \"#CBD5E1\")",
        "",
        "    draw_card(380, 150, \"中文释义\", active_step == \"zh\")",
        "    draw_smart_text(draw, (312, 422), item[\"zh\"], FONT_ZH_MAIN, FONT_IPA, fill=\"#FFFFFF\" if active_step == \"zh\" else \"#E2E8F0\")",
        "",
        "    draw_card(556, 200, \"英文释义\", active_step == \"enDef\")",
        "    for li, line in enumerate(wrap_lines(draw, item[\"en\"], FONT_EN_BODY, FONT_ZH_SUB, W - 420, False)[:3]):",
        "        draw_smart_text(draw, (312, 592 + li * 48), line, FONT_EN_BODY, FONT_ZH_SUB, fill=\"#FFFFFF\" if active_step == \"enDef\" else \"#CBD5E1\")",
        "",
        "    draw_card(782, 246, \"场景例句\", active_step == \"example\")",
        "    for li, line in enumerate(wrap_lines(draw, item[\"example\"], FONT_EN_BODY, FONT_ZH_SUB, W - 420, False)[:2]):",
        "        draw_smart_text(draw, (312, 816 + li * 46), line, FONT_EN_BODY, FONT_ZH_SUB, fill=\"#FFFFFF\" if active_step == \"example\" else \"#CBD5E1\")",
        "    for li, line in enumerate(wrap_lines(draw, item[\"exampleZh\"], FONT_ZH_SUB, FONT_EN_BODY, W - 420, True)[:2]):",
        "        draw_smart_text(draw, (312, 922 + li * 38), line, FONT_ZH_SUB, FONT_EN_BODY, fill=\"#94A3B8\")",
        "",
        "    img.save(out_png)",
        "",
        "def render_passage_slide(sent: dict, idx: int, total: int, active_step: str, is_bilingual: bool, out_png: str):",
        "    W, H = 1920, 1080",
        "    img = Image.new(\"RGB\", (W, H), \"#0F172A\")",
        "    draw = ImageDraw.Draw(img)",
        "",
        "    draw.rounded_rectangle([72, 48, 450, 104], radius=28, fill=\"#2563EB\")",
        "    draw_smart_text(draw, (100, 61), \"CELPIP Day " + DAY_META.day + " · 场景短文精读\", FONT_BADGE, FONT_IPA, fill=\"#FFFFFF\")",
        "    draw_smart_text(draw, (480, 61), " + JSON.stringify(PASSAGE_TITLE) + ", FONT_BADGE, FONT_IPA, fill=\"#93C5FD\")",
        "",
        "    prog_str = f\"句 {idx:02d} / {total:02d}\"",
        "    draw_smart_text(draw, (W - 72, 61), prog_str, FONT_BADGE, FONT_IPA, fill=\"#E2E8F0\", anchor=\"ra\")",
        "",
        "    draw.rounded_rectangle([72, 124, W - 72, 136], radius=6, fill=\"#1E293B\")",
        "    fill_w = max(36, int((idx / total) * (W - 144)))",
        "    draw.rounded_rectangle([72, 124, 72 + fill_w, 136], radius=6, fill=\"#38BDF8\")",
        "",
        "    steps = [(\"en1\", \"1. 英文原句示范\"), (\"zh\", \"2. 中文句意解析\"), (\"en2\", \"3. 英文跟读巩固\")] if is_bilingual else [(\"en1\", \"1. 英文原句同步带读\")]",
        "    px = 72",
        "    for key, label in steps:",
        "        is_act = (key == active_step)",
        "        pw = 310 if is_bilingual else 360",
        "        draw.rounded_rectangle([px, 168, px + pw, 224], radius=28, fill=\"#2563EB\" if is_act else \"#1E293B\", outline=\"#60A5FA\" if is_act else \"#334155\", width=2)",
        "        draw_smart_text(draw, (px + 34, 182), label, FONT_PILL, FONT_IPA, fill=\"#FFFFFF\" if is_act else \"#94A3B8\")",
        "        px += pw + 24",
        "",
        "    en_act = active_step in (\"en1\", \"en2\")",
        "    draw.rounded_rectangle([72, 258, W - 72, 570], radius=26, fill=\"#1E293B\" if en_act else \"#151F32\", outline=\"#38BDF8\" if en_act else \"#334155\", width=4 if en_act else 2)",
        "    for li, line in enumerate(wrap_lines(draw, sent[\"en\"], FONT_EN_ARTICLE, FONT_ZH_MAIN, W - 216, False)[:3]):",
        "        draw_smart_text(draw, (124, 316 + li * 68), line, FONT_EN_ARTICLE, FONT_ZH_MAIN, fill=\"#FFFFFF\" if en_act else \"#CBD5E1\")",
        "",
        "    zh_act = (active_step == \"zh\")",
        "    draw.rounded_rectangle([72, 600, W - 72, 790], radius=24, fill=\"#1E293B\" if zh_act else \"#151F32\", outline=\"#3B82F6\" if zh_act else \"#334155\", width=4 if zh_act else 2)",
        "    draw.rounded_rectangle([110, 628, 278, 674], radius=12, fill=\"#3B82F6\" if zh_act else \"#334155\")",
        "    draw_smart_text(draw, (132, 637), \"中文译文\", FONT_CARD_TAG, FONT_IPA, fill=\"#FFFFFF\")",
        "    for li, line in enumerate(wrap_lines(draw, sent[\"zh\"], FONT_ZH_ARTICLE, FONT_EN_BODY, W - 390, True)[:2]):",
        "        draw_smart_text(draw, (312, 646 + li * 54), line, FONT_ZH_ARTICLE, FONT_EN_BODY, fill=\"#FFFFFF\" if zh_act else \"#CBD5E1\")",
        "",
        "    draw.rounded_rectangle([72, 820, W - 72, 1024], radius=24, fill=\"#0B1220\", outline=\"#334155\", width=2)",
        "    draw_smart_text(draw, (110, 844), \"本句核心词汇：\", FONT_CARD_TAG, FONT_IPA, fill=\"#94A3B8\")",
        "    t_words = sent.get(\"words\", [])",
        "    if not t_words:",
        "        draw_smart_text(draw, (110, 916), \"本句为语境衔接句（无新增目标词）\", FONT_ZH_SUB, FONT_IPA_SM, fill=\"#64748B\")",
        "    else:",
        "        cx = 110",
        "        box_w = min(820, int((W - 240) / max(1, len(t_words))))",
        "        for w in t_words:",
        "            v = VOCAB_MAP.get(w)",
        "            if not v:",
        "                continue",
        "            draw.rounded_rectangle([cx, 888, cx + box_w, 996], radius=16, fill=\"#1E293B\", outline=\"#475569\", width=1)",
        "            draw_smart_text(draw, (cx + 24, 902), v[\"word\"], FONT_POS, FONT_ZH_SUB, fill=\"#60A5FA\")",
        "            ww = measure_smart_text(draw, v[\"word\"], FONT_POS, FONT_ZH_SUB)",
        "            draw_smart_text(draw, (cx + 40 + ww, 906), v[\"ipa\"], FONT_IPA_SM, FONT_ZH_SUB, fill=\"#CBD5E1\")",
        "            draw_smart_text(draw, (cx + 24, 948), f\"{v['pos']} {v['zh']}\", FONT_ZH_SUB, FONT_IPA_SM, fill=\"#E2E8F0\")",
        "            cx += box_w + 28",
        "",
        "    img.save(out_png)",
        "",
        "async def synthesize_mp3(text: str, voice: str, out_mp3: str):",
        "    comm = edge_tts.Communicate(text=text, voice=voice, rate=RATE)",
        "    await comm.save(out_mp3)",
        "",
        "def get_audio_duration(mp3_path: str) -> float:",
        "    cmd = [\"ffprobe\", \"-v\", \"error\", \"-show_entries\", \"format=duration\", \"-of\", \"default=noprint_wrappers=1:nokey=1\", mp3_path]",
        "    res = subprocess.run(cmd, capture_output=True, text=True, check=True)",
        "    return max(0.3, float(res.stdout.strip()))",
        "",
        "async def append_segment(tmp_dir: str, stem: str, render_fn, text: str, voice: str, pad_sec: float, segment_videos: list):",
        "    png_path = os.path.join(tmp_dir, f\"{stem}.png\")",
        "    mp3_path = os.path.join(tmp_dir, f\"{stem}.mp3\")",
        "    seg_mp4 = os.path.join(tmp_dir, f\"{stem}.mp4\")",
        "    render_fn(png_path)",
        "    await synthesize_mp3(text, voice, mp3_path)",
        "    dur = get_audio_duration(mp3_path) + pad_sec",
        "    subprocess.run([",
        "        \"ffmpeg\", \"-y\", \"-loglevel\", \"error\",",
        "        \"-loop\", \"1\", \"-i\", png_path,",
        "        \"-i\", mp3_path,",
        "        \"-af\", f\"apad=pad_dur={pad_sec}\",",
        "        \"-c:v\", \"libx264\", \"-tune\", \"stillimage\",",
        "        \"-pix_fmt\", \"yuv420p\", \"-r\", \"30\",",
        "        \"-c:a\", \"aac\", \"-b:a\", \"128k\",",
        "        \"-t\", f\"{dur:.3f}\",",
        "        seg_mp4",
        "    ], check=True)",
        "    segment_videos.append(seg_mp4)",
        "",
        "async def main():",
        "    if not shutil.which(\"ffmpeg\") or not shutil.which(\"ffprobe\"):",
        "        raise RuntimeError(\"未检测到 ffmpeg / ffprobe，请先安装: sudo apt install -y ffmpeg\")",
        "",
        "    tmp_dir = tempfile.mkdtemp(prefix=\"celpip_day" + DAY_META.day + "_mp4_\")",
        "    segment_videos = []",
        "    do_vocab = EXPORT_MODE in (\"vocab\", \"full_course\")",
        "    do_passage = EXPORT_MODE in (\"passage_bilingual\", \"passage_en\", \"full_course\")",
        "    passage_bi = EXPORT_MODE != \"passage_en\"",
        "",
        "    print(f\"开始生成 1080p 同步字幕视频 {OUTPUT_MP4}（模式：{EXPORT_MODE}）...\")",
        "    try:",
        "        if do_vocab:",
        "            total_v = len(VOCAB)",
        "            for idx, item in enumerate(VOCAB, 1):",
        "                print(f\"[词汇 {idx}/{total_v}] 正在合成: {item['word']} ...\")",
        "                word_prompt = \" \".join([f\"{item['word']}.\"] * WORD_REPEAT)",
        "                for step_key, text, voice, pad_sec in [",
        "                    (\"word\", word_prompt, EN_VOICE, PAUSE_SECONDS),",
        "                    (\"zh\", item[\"zh\"], ZH_VOICE, PAUSE_SECONDS),",
        "                    (\"enDef\", item[\"en\"], EN_VOICE, PAUSE_SECONDS),",
        "                    (\"example\", item[\"example\"], EN_VOICE, PAUSE_SECONDS + 0.5),",
        "                ]:",
        "                    await append_segment(",
        "                        tmp_dir, f\"v{idx:02d}_{step_key}\",",
        "                        lambda p, it=item, i=idx, t=total_v, sk=step_key: render_vocab_slide(it, i, t, sk, p),",
        "                        text, voice, pad_sec, segment_videos",
        "                    )",
        "",
        "        if do_passage:",
        "            total_s = len(PASSAGE)",
        "            for idx, sent in enumerate(PASSAGE, 1):",
        "                print(f\"[短文带读 {idx}/{total_s}] 正在合成第 {sent['id']} 句 ...\")",
        "                steps = [(\"en1\", sent[\"en\"], EN_VOICE, PAUSE_SECONDS if passage_bi else PAUSE_SECONDS + 0.5)]",
        "                if passage_bi:",
        "                    steps.append((\"zh\", sent[\"zh\"], ZH_VOICE, PAUSE_SECONDS))",
        "                    steps.append((\"en2\", sent[\"en\"], EN_VOICE, PAUSE_SECONDS + 0.5))",
        "                for step_key, text, voice, pad_sec in steps:",
        "                    await append_segment(",
        "                        tmp_dir, f\"a{idx:02d}_{step_key}\",",
        "                        lambda p, st=sent, i=idx, t=total_s, sk=step_key, bi=passage_bi: render_passage_slide(st, i, t, sk, bi, p),",
        "                        text, voice, pad_sec, segment_videos",
        "                    )",
        "",
        "        concat_txt = os.path.join(tmp_dir, \"concat.txt\")",
        "        with open(concat_txt, \"w\", encoding=\"utf-8\") as f:",
        "            for v in segment_videos:",
        "                f.write(f\"file '{v}'\" + chr(10))",
        "",
        "        subprocess.run([",
        "            \"ffmpeg\", \"-y\", \"-loglevel\", \"error\",",
        "            \"-f\", \"concat\", \"-safe\", \"0\",",
        "            \"-i\", concat_txt,",
        "            \"-c\", \"copy\",",
        "            OUTPUT_MP4",
        "        ], check=True)",
        "        print(chr(10) + f\"✅ 生成成功！已保存为: {OUTPUT_MP4}\")",
        "    finally:",
        "        shutil.rmtree(tmp_dir, ignore_errors=True)",
        "",
        "if __name__ == \"__main__\":",
        "    asyncio.run(main())"
      ];

      const blob = new Blob([mp4Lines.join("\n")], { type: "text/x-python;charset=utf-8" });
      triggerBlobDownload(blob, "generate_day" + DAY_META.day + "_mp4.py");
      showToast("⬇️ 已下载 1080p MP4 生成脚本 generate_day" + DAY_META.day + "_mp4.py");
    }

    // ==================== 12. 标签页切换与事件绑定 ====================
    function switchTab(tabName) {
      document.querySelectorAll(".tab-btn").forEach(b => {
        const active = b.dataset.tab === tabName;
        b.classList.toggle("border-blue-700", active);
        b.classList.toggle("text-blue-900", active);
        b.classList.toggle("font-bold", active);
        b.classList.toggle("border-transparent", !active);
        b.classList.toggle("text-slate-500", !active);
        b.classList.toggle("font-medium", !active);
      });

      document.getElementById("view-learn").classList.toggle("hidden", tabName !== "learn");
      document.getElementById("view-passage").classList.toggle("hidden", tabName !== "passage");
      document.getElementById("view-quiz").classList.toggle("hidden", tabName !== "quiz");
      document.getElementById("view-sentences").classList.toggle("hidden", tabName !== "sentences");

      if (tabName === "sentences") renderSentencesList();
      if (tabName === "passage") renderPassage();
    }

    document.addEventListener("DOMContentLoaded", () => {
      loadState();
      updateStats();
      renderCards();
      renderPassage();
      syncCanvasToMode();

      loadVoices();
      if ("speechSynthesis" in window) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
        let pollCount = 0;
        const pollTimer = setInterval(() => {
          pollCount++;
          loadVoices();
          if (enVoices.length > 0 || pollCount >= 8) clearInterval(pollTimer);
        }, 400);
      }

      // 音频引擎切换
      document.querySelectorAll(".engine-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          audioEngine = btn.dataset.engine;
          document.querySelectorAll(".engine-btn").forEach(b => {
            b.className = "engine-btn px-2.5 py-1 text-xs font-semibold rounded-md text-slate-600 hover:text-slate-900 transition";
          });
          btn.className = "engine-btn px-2.5 py-1 text-xs font-semibold rounded-md bg-white text-blue-800 shadow-sm transition";
          showToast(audioEngine === "online" ? "已切换为在线美音（稳定兜底）" : "已切换为自动/系统语音");
        });
      });

      document.getElementById("voice-en-select").addEventListener("change", e => {
        selectedEnVoiceURI = e.target.value;
        showToast("已切换英文朗读音色");
      });
      document.getElementById("voice-zh-select").addEventListener("change", e => {
        selectedZhVoiceURI = e.target.value;
        showToast("已切换中文朗读音色");
      });

      document.getElementById("btn-test-audio").addEventListener("click", function() {
        stopAllAudio();
        const myToken = ++sequenceToken;
        lastReplayFn = () => document.getElementById("btn-test-audio").click();
        showTeleprompter(null, "声音测试", "Audio test successful. Ready for CELPIP Day " + DAY_META.day + ".", "测试成功，音画字幕同步正常运行", true);
        speakReliable("Audio test successful. Ready for CELPIP Day " + DAY_META.day + ".", "en", this, speechRate, true).then(() => {
          if (myToken === sequenceToken) setTeleprompterStoppedState();
        });
      });

      document.querySelectorAll(".rate-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          speechRate = parseFloat(btn.dataset.rate);
          document.querySelectorAll(".rate-btn").forEach(b => {
            b.className = "rate-btn px-2.5 py-1 text-xs font-semibold rounded-md text-slate-600 hover:text-slate-900 transition";
          });
          btn.className = "rate-btn px-2.5 py-1 text-xs font-semibold rounded-md bg-white text-blue-800 shadow-sm transition";
        });
      });

      document.getElementById("btn-play-all").addEventListener("click", togglePlayAll);

      document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.addEventListener("click", () => switchTab(btn.dataset.tab));
      });

      // 词汇筛选与全局盲听开关
      document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          stopAllAudio();
          currentFilter = btn.dataset.filter;
          document.querySelectorAll(".filter-btn").forEach(b => {
            b.className = "filter-btn px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 transition";
          });
          btn.className = "filter-btn px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-blue-900 text-white transition";
          renderCards();
        });
      });

      document.getElementById("btn-toggle-all-blind").addEventListener("click", () => {
        globalReveal = !globalReveal;
        if (!globalReveal) cardRevealMap = {};
        document.getElementById("toggle-all-blind-text").textContent = globalReveal ? "全部隐藏盲听例句" : "全部显示盲听例句";
        renderCards();
      });

      // 场景短文精读栏按钮
      document.getElementById("btn-passage-read-en").addEventListener("click", () => togglePassageReadAll("en"));
      document.getElementById("btn-passage-read-bi").addEventListener("click", () => togglePassageReadAll("bi"));
      document.getElementById("btn-passage-toggle-zh").addEventListener("click", () => {
        passageShowZh = !passageShowZh;
        document.getElementById("passage-toggle-zh-text").textContent = passageShowZh ? "隐藏全篇译文" : "显示全篇译文";
        document.querySelectorAll(".passage-zh-item").forEach(el => el.classList.toggle("hidden", !passageShowZh));
      });

      // 提词器按钮
      document.getElementById("btn-tp-blind").addEventListener("click", function() {
        tpBlind = !tpBlind;
        const body = document.getElementById("tp-body");
        body.classList.toggle("blind-blur", tpBlind);
        this.textContent = tpBlind ? "👁️ 显示字幕" : "👁️ 隐藏字幕(盲听)";
      });
      document.getElementById("btn-tp-replay").addEventListener("click", () => {
        if (typeof lastReplayFn === "function") lastReplayFn();
      });
      document.getElementById("btn-tp-stop").addEventListener("click", stopAllAudio);
      document.getElementById("btn-tp-close").addEventListener("click", () => {
        stopAllAudio();
        hideTeleprompter();
      });

      // 听力盲测
      document.querySelectorAll(".qmode-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          quizMode = btn.dataset.qmode;
          document.querySelectorAll(".qmode-btn").forEach(b => {
            b.className = "qmode-btn px-3 py-1.5 text-xs font-medium rounded-md text-slate-600 hover:text-slate-900 transition";
          });
          btn.className = "qmode-btn px-3 py-1.5 text-xs font-semibold rounded-md bg-white text-blue-800 shadow-sm transition";
          if (!document.getElementById("quiz-active-screen").classList.contains("hidden")) {
            renderQuizQuestion();
            playQuizAudio();
          }
        });
      });
      document.getElementById("btn-quiz-start").addEventListener("click", () => startQuiz(VOCAB_DATA));
      document.getElementById("btn-quiz-replay").addEventListener("click", playQuizAudio);
      document.getElementById("btn-quiz-next").addEventListener("click", () => {
        if (quizIdx < quizQuestions.length - 1) {
          quizIdx++;
          renderQuizQuestion();
          playQuizAudio();
        } else {
          showQuizResult();
        }
      });
      document.getElementById("btn-quiz-restart").addEventListener("click", () => startQuiz(VOCAB_DATA));
      document.getElementById("btn-quiz-retry-missed").addEventListener("click", () => {
        if (quizMissed.length > 0) startQuiz(quizMissed);
      });

      // 造句复制与清空弹窗
      document.getElementById("btn-copy-sentences").addEventListener("click", copyAllSentences);
      const resetModal = document.getElementById("reset-modal");
      document.getElementById("btn-open-reset").addEventListener("click", () => resetModal.classList.remove("hidden"));
      document.getElementById("btn-cancel-reset").addEventListener("click", () => resetModal.classList.add("hidden"));
      document.getElementById("btn-confirm-reset").addEventListener("click", () => {
        VOCAB_DATA.forEach(item => {
          state.mastered[item.word] = false;
          state.sentences[item.word] = "";
        });
        saveState();
        updateStats();
        renderCards();
        renderSentencesList();
        resetModal.classList.add("hidden");
        showToast("已清空 Day " + DAY_META.day + " 全部进度");
      });

      // 导出弹窗与控制
      const exportModal = document.getElementById("export-modal");
      document.getElementById("btn-open-export").addEventListener("click", () => {
        syncCanvasToMode();
        exportModal.classList.remove("hidden");
      });
      document.getElementById("btn-passage-export").addEventListener("click", () => {
        document.getElementById("exp-mode").value = "passage_bilingual";
        syncCanvasToMode();
        exportModal.classList.remove("hidden");
      });
      document.getElementById("btn-close-export").addEventListener("click", async () => {
        if (isPreviewingVideo) await togglePreviewVideo();
        if (isRecordingExport) await finishAndDownloadRecording();
        exportModal.classList.add("hidden");
      });
      document.getElementById("exp-mode").addEventListener("change", syncCanvasToMode);
      document.getElementById("exp-scope").addEventListener("change", syncCanvasToMode);

      document.querySelectorAll(".exptab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const target = btn.dataset.exptab;
          document.querySelectorAll(".exptab-btn").forEach(b => {
            const active = b.dataset.exptab === target;
            b.classList.toggle("border-blue-700", active);
            b.classList.toggle("text-blue-900", active);
            b.classList.toggle("font-bold", active);
            b.classList.toggle("border-transparent", !active);
            b.classList.toggle("text-slate-500", !active);
            b.classList.toggle("font-medium", !active);
          });
          document.getElementById("exppanel-record").classList.toggle("hidden", target !== "record");
          document.getElementById("exppanel-python").classList.toggle("hidden", target !== "python");
        });
      });

      document.getElementById("btn-preview-video").addEventListener("click", togglePreviewVideo);
      document.getElementById("btn-start-record").addEventListener("click", startBrowserMp4Recording);
      document.getElementById("btn-stop-record").addEventListener("click", finishAndDownloadRecording);
      document.getElementById("btn-download-py-mp4").addEventListener("click", () => downloadPythonScript("mp4"));
      document.getElementById("btn-download-py-mp3").addEventListener("click", () => downloadPythonScript("mp3"));
      document.getElementById("btn-copy-py-cmd").addEventListener("click", () => {
        copyTextToClipboard(document.getElementById("py-cmd-text").textContent, "📋 已复制运行命令！");
      });
    });
  