// Every string the app shows, in both languages. Add a key to both; TypeScript reports one that is missing.

export type Locale = 'zh-HK' | 'en'

const zhHK = {
  back: '返回 {brand}',
  loading: '正在準備課堂材料…',
  needsJs: '請啟用 JavaScript，再重新載入。',
  loadFailed: '課堂材料未能載入。請檢查連線或重新由入口網站開啟。',
  retry: '重新載入',
  starter: '這是開發範本。請先完成實際活動及測試，再加入課堂目錄。',
  credit: 'AI 額度 剩 {percent}%',
  source: '在 GitHub 查看原始碼',
  newTab: '（在新分頁開啟）',
  promptLabel: '想問 AI 甚麼？',
  send: '傳送',
  stop: '停止',
  answer: '回應',
  creditExhausted: '免費額度已用完',
  copyApp: '你可以在 GitHub 複製這個 App，用自己的 AI 服務（網址、金鑰和模型）執行。',
  aiPaused: 'AI 暫時停用',
  aiPausedWhy: '本網站這個月的免費 AI 預算已經用完，下個月會恢復。',
  rateLimited: '太頻密，請稍後再試',
  usageUnavailable: '用量服務暫時未能使用，請稍後再試。',
  accountInactive: '這個帳戶已停用。',
  reload: '登入已過期，請重新載入頁面。',
  invalidPrompt: '請輸入 1 至 4000 字。',
  error: '出現問題，請再試一次。',
  openFrom: '請由 {brand} 進入',
  openLink: '前往 {brand} 打開這個 App',
  notConfigured: '這個 App 尚未完成設定',
}

export type Key = keyof typeof zhHK

const en: Record<Key, string> = {
  back: 'Back to {brand}',
  loading: 'Preparing the activity…',
  needsJs: 'Enable JavaScript and reload the page.',
  loadFailed: 'Could not load the activity. Check the connection or reopen it from the portal.',
  retry: 'Reload',
  starter: 'Development starter. Complete and test the activity before adding it to a class catalogue.',
  credit: 'AI credit {percent}% left',
  source: 'View the source on GitHub',
  newTab: ' (opens in a new tab)',
  promptLabel: 'What would you like to ask the AI?',
  send: 'Send',
  stop: 'Stop',
  answer: 'Answer',
  creditExhausted: 'Your free AI credit is used up',
  copyApp: 'You can copy this app from GitHub and run it with your own AI service (its address, key and model).',
  aiPaused: 'AI is paused for now',
  aiPausedWhy: 'This site\'s free AI budget for this month is used up; it comes back next month.',
  rateLimited: 'Too many requests. Please try again shortly.',
  usageUnavailable: 'The usage service is not available at the moment. Please try again shortly.',
  accountInactive: 'This account is not active.',
  reload: 'Your session has expired. Please reload the page.',
  invalidPrompt: 'Please type between 1 and 4000 characters.',
  error: 'Something went wrong. Please try again.',
  openFrom: 'Please open this app from {brand}',
  openLink: 'Open this app from {brand}',
  notConfigured: 'This app is not set up yet',
}

const messages: Record<Locale, Record<Key, string>> = { 'zh-HK': zhHK, en }

/**
 * The first language in an Accept-Language header (browsers list them by preference) that the app knows, else Chinese.
 * Cantonese, which has a tag of its own (`yue`), is Chinese here.
 */
export function localeFrom(acceptLanguage: string | null): Locale {
  const known = (acceptLanguage ?? '').split(',').map((s) => /^\s*(zh|yue|en)\s*(?:[-;]|$)/i.exec(s)?.[1].toLowerCase())
  return known.find(Boolean) === 'en' ? 'en' : 'zh-HK'
}

/** The text for `key` in `locale`, with `{name}` placeholders filled from `values`. */
export function t(locale: Locale, key: Key, values: Record<string, string> = {}): string {
  return messages[locale][key].replace(/\{(\w+)\}/g, (m, name: string) => values[name] ?? m)
}

// Classroom interface. Question data is in the activity folder.
export const classroomTexts: Record<string,Record<Locale,string>> = {
  "k66e559ab12b0": {
    "zh-HK": "關閉",
    "en": "Close"
  },
  "kdbf2f1a0fb32": {
    "zh-HK": "已建立工作檔，可在本作品重新開啟。",
    "en": "Open the saved file here to resume."
  },
  "k5902114c52bf": {
    "zh-HK": "載入工作檔",
    "en": "Open project"
  },
  "k636f4f38bd61": {
    "zh-HK": "載入後會取代目前的進度。如要保留，請先下載原有工作檔。",
    "en": "Opening this file replaces this session. Save your current work first if you want to keep it."
  },
  "k97dd8d6de73f": {
    "zh-HK": "先儲存",
    "en": "Save first"
  },
  "k1800e4dbf3b7": {
    "zh-HK": "取消",
    "en": "Cancel"
  },
  "k454e67ce328c": {
    "zh-HK": "載入",
    "en": "Open"
  },
  "k4caa36f5d05c": {
    "zh-HK": "已載入工作檔。",
    "en": "Project opened."
  },
  "kdf10c5d6c7b4": {
    "zh-HK": "這份檔案不適用。請選擇本作品匯出的工作檔。",
    "en": "Choose a valid file previously saved from this activity."
  },
  "kc65c933569a5": {
    "zh-HK": "作品與顯示",
    "en": "Work and display"
  },
  "k559de1991d13": {
    "zh-HK": "匯出圖卡",
    "en": "Export a card"
  },
  "k89fa1b6c7de2": {
    "zh-HK": "下載工作檔",
    "en": "Save project"
  },
  "kade0b2af36a6": {
    "zh-HK": "開啟工作檔",
    "en": "Open project"
  },
  "k9901af49ec96": {
    "zh-HK": "教師手記與資料來源",
    "en": "Teaching notes and sources"
  },
  "k8ab674115cc3": {
    "zh-HK": "退出全螢幕",
    "en": "Exit full screen"
  },
  "kf46fc0c3957d": {
    "zh-HK": "全螢幕",
    "en": "Full screen"
  },
  "kf5acf9a9eed1": {
    "zh-HK": "重新開始",
    "en": "Start over"
  },
  "ka09f973fdea4": {
    "zh-HK": "活動內容只在這一頁處理。離開前請另存工作檔，在共用裝置上使用後請關閉分頁。",
    "en": "All activity data stays on this page. Save before leaving. Close the tab on a shared device."
  },
  "k8f3710caaef7": {
    "zh-HK": "教師手記",
    "en": "Teaching notes"
  },
  "k1017c63cd0b2": {
    "zh-HK": "資料來源",
    "en": "References"
  },
  "kfede16efe167": {
    "zh-HK": "作品圖卡",
    "en": "Your card"
  },
  "k46f9544fda95": {
    "zh-HK": "下載圖卡",
    "en": "Save PNG"
  },
  "k62ad7f590e2b": {
    "zh-HK": "列印",
    "en": "Print"
  },
  "k52e42641d4e4": {
    "zh-HK": "分享",
    "en": "Share"
  },
  "k1ab23415058a": {
    "zh-HK": "工作檔",
    "en": "Project"
  },
  "kf380772ecfb4": {
    "zh-HK": "分享前請核對畫面及文字，避免包含個人資料。",
    "en": "Check the picture and text for personal details before sharing."
  },
  "kab10523f10ed": {
    "zh-HK": "可先下載，再傳送圖卡。",
    "en": "Download the card to share it."
  },
  "kfd22e67bd4fb": {
    "zh-HK": "暫時未能匯出，請再試一次。",
    "en": "Could not export. Please try again."
  },
  "kef8921a9b938": {
    "zh-HK": "教師手記",
    "en": "Notes"
  },
  "kabe77e262114": {
    "zh-HK": "活動",
    "en": "Activities"
  },
  "k003afa5c8d12": {
    "zh-HK": "匯出",
    "en": "Export"
  },
  "kdc927c5c41c8": {
    "zh-HK": "更多選項",
    "en": "More"
  },
  "k8955ba2df942": {
    "zh-HK": "此裝置未能切換全螢幕。",
    "en": "Full screen is unavailable."
  },
  "ke9a6c94317f8": {
    "zh-HK": "重新開始？",
    "en": "Start over?"
  },
  "kfe2b2612ed6d": {
    "zh-HK": "這次活動的紀錄將會清除。",
    "en": "This clears the current activity."
  },
  "kdcaa902093eb": {
    "zh-HK": "現代示意",
    "en": "Modern model"
  },
  "ka2bbe03f653c": {
    "zh-HK": "正在打開圖幅…",
    "en": "Opening map…"
  },
  "k86fa0d7687a7": {
    "zh-HK": "自選位置",
    "en": "My pin"
  },
  "k96fd8932a4c0": {
    "zh-HK": "水域",
    "en": "Water"
  },
  "k62b0496c1417": {
    "zh-HK": "陸地",
    "en": "Land"
  },
  "k2415e4d29e49": {
    "zh-HK": "工程中",
    "en": "Works"
  },
  "k78eab0e5a1ed": {
    "zh-HK": "未能判斷",
    "en": "Unclear"
  },
  "k96442f11e933": {
    "zh-HK": "未記錄",
    "en": "Unmarked"
  },
  "k0d12ab5f0ef9": {
    "zh-HK": "按你的記錄，從水域變成陸地的轉變發生在以下兩幅圖所示的時期之間。",
    "en": "Your entries place a change from water to land between these sheets."
  },
  "k84a53b39e54d": {
    "zh-HK": "目前的記錄不足以界定單一次水域變成陸地的時段。可能本來已是陸地，亦可能需要其他資料。",
    "en": "These observations cannot bracket a single change from water to land. The site may already be on land or more evidence may be needed."
  },
  "k0312d15611bd": {
    "zh-HK": "放大查看附近的路口、海堤或山坡。比較一項可以在兩幅圖認出的特徵。",
    "en": "Look for a junction, seawall or hill visible in both maps."
  },
  "k039b0aaa3217": {
    "zh-HK": "九龍半島",
    "en": "Kowloon Peninsula"
  },
  "ka324d675ad06": {
    "zh-HK": "選取地點",
    "en": "Site"
  },
  "ke2728f0944e0": {
    "zh-HK": "右圖",
    "en": "Right"
  },
  "kbf896f455d72": {
    "zh-HK": "左圖",
    "en": "Left"
  },
  "k5c4f3876ca64": {
    "zh-HK": "交換兩圖",
    "en": "Swap sheets"
  },
  "kac6f810d7867": {
    "zh-HK": "九龍對照地圖。方向鍵平移，加減鍵縮放。",
    "en": "Kowloon comparison. Arrow keys pan. Plus and minus zoom."
  },
  "kac62d875476d": {
    "zh-HK": "放大",
    "en": "Zoom in"
  },
  "kbc5d648cf04c": {
    "zh-HK": "縮小",
    "en": "Zoom out"
  },
  "k7b8beba27f9e": {
    "zh-HK": "回到圖釘",
    "en": "Centre on pin"
  },
  "k436673515b17": {
    "zh-HK": "只看左圖",
    "en": "Left only"
  },
  "k5141eb56c7b9": {
    "zh-HK": "移動分界線",
    "en": "Move divider"
  },
  "k353301c6c8cd": {
    "zh-HK": "只看右圖",
    "en": "Right only"
  },
  "k63a71688769b": {
    "zh-HK": "同一位置",
    "en": "Fixed position"
  },
  "kb556fa00a3f4": {
    "zh-HK": "取消選點",
    "en": "Cancel"
  },
  "kc371d63504b3": {
    "zh-HK": "另選位置",
    "en": "Place a pin"
  },
  "k9b6108e63423": {
    "zh-HK": "按地圖選點，或用方向鍵移動地圖，然後按 Enter 選取中心。",
    "en": "Tap the map or pan with the arrow keys, then press Enter to place the pin at the centre."
  },
  "k8edbe3cac057": {
    "zh-HK": "顯示 60 米參考圈",
    "en": "60 m reference circle"
  },
  "ka194bcbbd71d": {
    "zh-HK": "這是比較鄰近位置的自訂距離，並非測量誤差值。",
    "en": "This radius is for comparison. It is not an accuracy estimate."
  },
  "kbb569293e432": {
    "zh-HK": "同地四圖",
    "en": "Four views"
  },
  "k90f836043b6f": {
    "zh-HK": "逐年判讀",
    "en": "Read each map"
  },
  "k343defb6094f": {
    "zh-HK": "左右拖動分界線，拖動圖面平移。現代圖按建築輪廓及舊地形資料繪製，只供定位。",
    "en": "Drag the divider or pan the map. The modern model uses building footprints and older elevation data for orientation."
  },
  "k08c3fd658ac3": {
    "zh-HK": "上一幅",
    "en": "Previous"
  },
  "k37d5f887dcec": {
    "zh-HK": "下一幅",
    "en": "Next"
  },
  "k1828d7860084": {
    "zh-HK": "歷史地圖，可用方向鍵平移",
    "en": "Historic sheet. Use the arrow keys to pan."
  },
  "k03383817c79e": {
    "zh-HK": "地圖判讀",
    "en": "Read the map"
  },
  "k93974fa77029": {
    "zh-HK": "圖釘下是甚麼？",
    "en": "What is under the pin?"
  },
  "kbbba96c9ec4d": {
    "zh-HK": "先找附近的標記和界線，留白未必等於海面。選擇「未能判斷」可保留疑問。",
    "en": "Look for labels and boundaries. A blank space need not be water. Use “Unclear” when evidence is weak."
  },
  "k9810f9e9c33b": {
    "zh-HK": "整理證據",
    "en": "Review evidence"
  },
  "k0355a01f7493": {
    "zh-HK": "下一幅未記錄的地圖",
    "en": "Next unmarked map"
  },
  "k4bf0807c1ca4": {
    "zh-HK": "與另一幅疊圖比較",
    "en": "Compare with another map"
  },
  "k58467891de41": {
    "zh-HK": "我的判讀",
    "en": "My reading"
  },
  "kf08c2086b6b1": {
    "zh-HK": "哪些圖和標記支持你的判斷？",
    "en": "Which sheets and marks support your claim?"
  },
  "kc78b665c9a6c": {
    "zh-HK": "在……年圖上，我看到……。與……年比較，我認為……。",
    "en": "I saw … on the … map. Compared with …, this suggests …"
  },
  "kc39b3755c969": {
    "zh-HK": "仍未能確定甚麼？還可以查哪項資料？",
    "en": "What is uncertain? What else would you check?"
  },
  "k5c1a7322c203": {
    "zh-HK": "匯出這一頁",
    "en": "Export this page"
  },
  "kcf4cc997a613": {
    "zh-HK": "收起對讀提示",
    "en": "Hide the reading"
  },
  "k1a02e80ff85c": {
    "zh-HK": "查看對讀提示",
    "en": "Check a reading"
  },
  "k5b7060374d1a": {
    "zh-HK": "其他地點的筆記仍在本分頁內。可從選單下載完整工作檔。",
    "en": "Your other sites remain in this tab. Download the full project from the menu."
  },
  "k855972acf531": {
    "zh-HK": "更換自選位置？",
    "en": "Replace your custom pin?"
  },
  "kdf8443ab33fc": {
    "zh-HK": "舊自選位置的筆記會被取代，九個指定地點不受影響。",
    "en": "Only the previous custom pin and its notes will be replaced."
  },
  "k2fbde17be8f1": {
    "zh-HK": "更換",
    "en": "Replace"
  },
  "k9265292518d9": {
    "zh-HK": "用同一個位置檢驗「這裏曾經是海」的說法。適合高小常識或人文科、中學地理與歷史的地圖探究。",
    "en": "Use a fixed point to examine a claim about land reclamation. Designed for primary humanities and secondary geography or history."
  },
  "k33c0fcfe4d9b": {
    "zh-HK": "先預測 · 2 分鐘",
    "en": "Predict · 2 min"
  },
  "k7c905a4e5c51": {
    "zh-HK": "選香港體育館，在左圖選 1947，右圖選現代示意。把分界移到最左，先看今日地標。學生預測後才拉開舊圖。",
    "en": "Start at the Coliseum. Put 1947 on the left and the model on the right. Move the divider fully left. Predict before revealing the old map."
  },
  "kc371486018c8": {
    "zh-HK": "讀圖 · 6 分鐘",
    "en": "Read · 6 min"
  },
  "k3b3960208051": {
    "zh-HK": "記下四幅圖所見。留意岸線、海堤、鐵路、填海工程標記及英文地名。放大和移動圖面，開啟參考圈，檢查稍移位置後判斷會否不同。",
    "en": "Classify each sheet. Look for shoreline, seawalls, railways, works and place names. Use the comparison circle to inspect how nearby observations might differ."
  },
  "kce69e3b7e1a1": {
    "zh-HK": "討論證據 · 4 分鐘",
    "en": "Discuss · 4 min"
  },
  "kd2a355e90530": {
    "zh-HK": "對照香港天文台或九龍公園體育館。分清土地形成與建築落成。匯出有四幅圖、判讀及限制的證據簿。",
    "en": "Contrast with the Observatory or Kowloon Park Sports Centre. Separate formation of land from construction of buildings. Export four details with your case and its limitations."
  },
  "k9ccee0c2ec9e": {
    "zh-HK": "地圖按原附香港 1980 方格坐標定位。舊圖有變形、符號簡化、圖框和更新時差。圖釘是現代建築輪廓的概略中心，60 米圈只供討論。現代示意圖使用簡化建築物和較早地形，留白與深色均不可單獨作為海域證明。",
    "en": "Sheets use their supplied Hong Kong 1980 Grid references. Scans, symbols, sheet edges and revision dates introduce uncertainty. Presets use approximate modern footprint centres. The 60 m circle is illustrative. Neither empty nor dark areas in the model prove the presence of water."
  },
  "k847aa1a74934": {
    "zh-HK": "原始資料的知識產權屬政府所有。DD365 節錄、配準及簡化，僅供教學。",
    "en": "Government retains intellectual property in its data. Excerpts and simplified model by DD365."
  },
  "kfef5cb690023": {
    "zh-HK": "觀察的時段",
    "en": "Date bracket"
  },
  "ka339bd2baa00": {
    "zh-HK": "我的判斷",
    "en": "My claim"
  },
  "k1a61a51a845d": {
    "zh-HK": "仍待核實",
    "en": "To check"
  },
  "k278dd2e4962f": {
    "zh-HK": "圖釘標示同一坐標。圖幅有定位誤差和更新時差，圖示時段不能當作工程完成日期。",
    "en": "All four pins use one coordinate. Registration and update dates vary. These maps do not establish exact completion dates."
  },
  "k0ef3c321adf8": {
    "zh-HK": "圈的半徑為 60 米，只供比較鄰近位置。",
    "en": "A 60 m reference circle is shown for comparison."
  },
  "k4335b064ea0c": {
    "zh-HK": "疊圖",
    "en": "Overlay"
  },
  "k71af2bbc86f8": {
    "zh-HK": "四圖追蹤",
    "en": "Trace"
  },
  "k9a787ee0cf7c": {
    "zh-HK": "證據簿",
    "en": "Evidence"
  },
  "kd3d6d5058db7": {
    "zh-HK": "無法載入圖幅。請重新開啟。",
    "en": "Map files unavailable. Please reopen."
  }
}

// The two languages of the shared desk and the authored task prompts.
export const dd365Texts = {
  'zh-HK': {
    graphics: '繪圖方式',
    flat: '另開輕量版',
    depth: '另開立體版',
    alternate: '從示例開始，本頁保留。立體效果視裝置的圖像處理能力而定。',
    flatOn: '正在使用輕量繪圖。學習任務及計算方式維持不變。',
    chapters: '章節',
    back: '返回作品目錄',
    about: '作品資料',
    native: '顯示原有工具列',
    nativeOff: '收起原有工具列',
    home: '活動',
    common: '課堂工具',
    actions: '學科操作',
    undo: '復原',
    redo: '重做',
    restart: '另開一次活動',
    retry: '重新開始',
    retryBody: '另開一頁由示例開始，本頁的進度會保留至關閉為止。',
    fresh: '開啟新分頁',
    cancel: '取消',
    disabled: '目前沒有可以復原的步驟。',
    original: '原有工具',
    files: '檔案',
    desk: '教學',
    close: '關閉',
    return: '返回活動',
    done: '完成',
    lang: '切換課堂工具語言至英文',
    language: 'EN',
    frameOnly: '課堂工具已切換為繁體中文，原有教材保留原文。',
    fullLang: '已切換至繁體中文。',
    room: '教師桌',
    plan: '備課',
    send: '派題',
    review: '看回應',
    team1: '個人',
    team2: '二人一組',
    team3: '小組',
    length: '課堂時間',
    minutes: '分鐘',
    timed: '建議時間',
    step0: '想一想',
    step1: '動手做',
    step2: '說明發現',
    step: '步驟',
    next: '下一步',
    prev: '上一步',
    board: '投影題目',
    boardNow: '在本頁投影',
    second: '另開投影視窗',
    otherWindow: '投影視窗已開啟。請只分享題目視窗。',
    focus: '顯示投影視窗',
    end: '結束投影',
    hide: '遮蓋題目',
    reveal: '顯示題目',
    covered: '已暫停投影',
    free: '請看老師示範',
    start: '開始計時',
    pause: '暫停計時',
    clearTime: '重新計時',
    timeEnd: '時間到',
    pen: '畫筆',
    rubber: '清除筆畫',
    hideToolbar: '隱藏工具列',
    view: '檢視',
    question: '本節問題',
    penHint: '在題目上畫線，或點選起點和終點。切換步驟後可返回查看。',
    presentHint: '投影只顯示預設題目和課堂筆畫。請在返回教學頁前停止分享螢幕。',
    blocked: '視窗未能開啟。請選「在本頁投影」。',
    onPage: '結束後返回本頁活動。',
    showWork: '示範目前作品',
    showWorkHint: '這會顯示作品現有內容。請先檢查姓名、相片和答案。',
    nativeGuide: '原有教學指引',
    more: '教學提示與資料',
    expected: '學習成果',
    check: '課前留意',
    choose: '選擇開場步驟',
    handout: '下載任務紙',
    print: '列印或另存 PDF',
    assignBody: '學生開啟後會看見所選步驟，然後進入相同的活動示例。',
    link: '複製題目連結',
    qr: '學生題目二維碼',
    noLink: '這個版本只在本機使用。請投影題目或下載任務紙交給學生。',
    noState: '連結只包含預設步驟，不會傳送目前作品、姓名或答案。學生仍須有權使用學校入口。',
    copied: '已複製題目連結。',
    selectLink: '請複製已選取的網址。',
    openTask: '開始活動',
    safety: '不含作答資料',
    taskHint: '活動後，在「檔案」開啟「學習卡」，寫下自己的發現。',
    filesTitle: '作品與學習卡',
    work: '目前作品',
    continue: '繼續編輯',
    save: '下載工作檔',
    open: '開啟工作檔',
    solo: '課堂紀錄',
    card: '學習卡',
    cardHint: '寫下觀察，下載後交給老師。',
    fileHint: '工作檔和學習卡用途不同。離開前請另存所需檔案。',
    noFile: '目前畫面可另存學習卡。',
    tip: '只保留在這個分頁，不會自動交給老師。',
    safe: '毋須填寫姓名。請避免寫入個人資料。',
    a0: '我的想法',
    a1: '我做了甚麼',
    a2: '我的證據',
    ph0: '我原先認為……',
    ph1: '我改動了……',
    ph2: '我觀察到……因此……',
    openCard: '開啟學習卡',
    downloadCard: '下載學習卡',
    printCard: '列印學習卡',
    workCard: '交給老師的檔案為 .dd365card。原有作品請另存工作檔。',
    nothing: '請先寫下一項觀察。',
    wrong: '這份學習卡不適用。請核對作品編號、活動和檔案內容。',
    replace: '用檔案取代現有學習卡？',
    replaceHint: '目前這張學習卡的內容將會被取代，課堂作品維持不變。',
    confirm: '確認取代',
    ready: '已建立下載，請檢查下載資料夾。',
    opened: '已開啟本作品的學習卡。',
    reviewTitle: '比較同一題的回應',
    collect: '開啟學生學習卡',
    moreCards: '加入學習卡',
    how: '請學生從「檔案」下載學習卡，經學校原有渠道交回。可一次選取多份檔案，在本機並排閱讀。',
    accepts: '只讀取本活動的 .dd365card，每次課堂最多 50 份。關閉分頁後清除。',
    loaded: '已讀取',
    omit: '未能加入',
    badGroup: '只接受本活動的有效學習卡。請核對檔案、大小和數量。',
    clearGroup: '清除這批回應',
    areYouSure: '從本頁清除全部回應？',
    stillThere: '原來下載的檔案不會刪除。',
    clear: '清除',
    blank: '未填寫',
    side: '選兩份並排閱讀',
    response: '學習卡',
    prevCard: '上一份',
    nextCard: '下一份',
    error: '這個操作暫時未能使用，請查看原有工具。',
    challenge: '課堂任務紙',
    demo: '放大示範',
    stop: '停止',
    status: '投影中',
    notice: '資料只在本機處理',
    guide: '操作說明',
    shortcuts: '投影時可用左右鍵轉頁、空白鍵計時、P 鍵畫線、Esc 鍵離開。',
    fileClass: '下載及分享',
    report: '學習卡摘要',
    take: '用此步驟開始',
    join: '學生預覽',
    manual: '返回教師桌',
    nativeTip: '學科工具可在原有工作區使用。',
    mode: '顯示選項',
    tag: '課堂',
  },
  en: {
    graphics: 'Rendering',
    flat: 'Open a lighter view',
    depth: 'Open the 3D view',
    alternate: 'The example opens in a new tab. The current tab stays open. 3D depends on device support.',
    flatOn: 'The lighter view keeps the same task and calculations.',
    chapters: 'Chapters',
    back: 'Back to the collection',
    about: 'About this activity',
    native: 'Show original toolbar',
    nativeOff: 'Hide original toolbar',
    home: 'Activity',
    common: 'Class tools',
    actions: 'Activity controls',
    undo: 'Undo',
    redo: 'Redo',
    restart: 'Open a fresh activity',
    retry: 'Start over',
    retryBody: 'A fresh example will open in a new tab. Work in this tab stays here until you close it.',
    fresh: 'Open in a new tab',
    cancel: 'Cancel',
    disabled: 'There is nothing to undo yet.',
    original: 'Original tools',
    files: 'Files',
    desk: 'Teach',
    close: 'Close',
    return: 'Back to activity',
    done: 'Done',
    lang: 'Switch class tools to Traditional Chinese',
    language: '繁',
    frameOnly: 'Class tools are now in English. The lesson retains its original language.',
    fullLang: 'Switched to English.',
    room: 'Teacher desk',
    plan: 'Plan',
    send: 'Assign',
    review: 'Review',
    team1: 'Individual',
    team2: 'Pairs',
    team3: 'Groups',
    length: 'Lesson time',
    minutes: 'min',
    timed: 'Suggested time',
    step0: 'Think',
    step1: 'Try',
    step2: 'Explain',
    step: 'Step',
    next: 'Next',
    prev: 'Back',
    board: 'Present',
    boardNow: 'Present here',
    second: 'Open board window',
    otherWindow: 'Board open. Share only the question window.',
    focus: 'Show board window',
    end: 'End presentation',
    hide: 'Cover',
    reveal: 'Reveal',
    covered: 'Screen covered',
    free: 'Watch the demonstration',
    start: 'Start timer',
    pause: 'Pause timer',
    clearTime: 'Restart timer',
    timeEnd: 'Time is up',
    pen: 'Pen',
    rubber: 'Clear marks',
    hideToolbar: 'Hide tools',
    view: 'View',
    question: 'Lesson question',
    penHint: 'Draw, or tap two endpoints. Your marks stay with this step.',
    presentHint: 'The board shows preset prompts and marks only. Stop sharing before you return to the desk.',
    blocked: 'Window unavailable. Choose Present here.',
    onPage: 'Return to this activity after presenting.',
    showWork: 'Show current work',
    showWorkHint: 'The current work will be visible. Check names, photos and answers first.',
    nativeGuide: 'Activity guide',
    more: 'Notes and sources',
    expected: 'Outcome',
    check: 'Before class',
    choose: 'Start at',
    handout: 'Save task sheet',
    print: 'Print or save PDF',
    assignBody: 'Students see the chosen prompt, then enter the same example.',
    link: 'Copy task link',
    qr: 'Student task QR code',
    noLink: 'This version is local. Present the prompt or give students the task sheet.',
    noState:
      'Links contain a preset step only. No session, names or answers are sent. Students need access to the site.',
    copied: 'Link copied.',
    selectLink: 'Copy the selected address.',
    openTask: 'Start activity',
    safety: 'No responses included',
    taskHint: 'After the activity, open Response card in Files to record a finding.',
    filesTitle: 'Work and responses',
    work: 'Current work',
    continue: 'Keep editing',
    save: 'Save project',
    open: 'Open project',
    solo: 'Class record',
    card: 'Response card',
    cardHint: 'Record a finding and give the file to your teacher.',
    fileHint: 'Projects and response cards are separate. Save what you need before leaving.',
    noFile: 'Save a response card for this activity.',
    tip: 'Kept in this tab only. Nothing is sent automatically.',
    safe: 'No name needed. Leave out personal details.',
    a0: 'My prediction',
    a1: 'What I tried',
    a2: 'My evidence',
    ph0: 'At first I thought…',
    ph1: 'I changed…',
    ph2: 'I noticed… so…',
    openCard: 'Open response',
    downloadCard: 'Save response',
    printCard: 'Print response',
    workCard: 'Give the .dd365card file to your teacher. Save the project separately.',
    nothing: 'Add one observation first.',
    wrong: 'This card cannot be used here. Check the activity and the file.',
    replace: 'Replace this response with the selected file?',
    replaceHint: 'Only the response card will be replaced. Your activity stays intact.',
    confirm: 'Replace',
    ready: 'Download started. Check your Downloads.',
    opened: 'Response card opened.',
    reviewTitle: 'Compare responses',
    collect: 'Open student cards',
    moreCards: 'Add cards',
    how: 'Students save a card in Files and hand it in through your existing channel. Select several files to compare them here.',
    accepts: 'Only .dd365card files for this activity. Up to 50 in this tab. Closing the tab clears the list.',
    loaded: 'Loaded',
    omit: 'Skipped',
    badGroup: 'Check the activity, file size and the 50-card limit.',
    clearGroup: 'Clear these cards',
    areYouSure: 'Remove all responses from this tab?',
    stillThere: 'Your downloaded files will be untouched.',
    clear: 'Clear',
    blank: 'No response',
    side: 'Choose two to compare',
    response: 'Response',
    prevCard: 'Previous card',
    nextCard: 'Next card',
    error: 'This action is unavailable. Check the original toolbar.',
    challenge: 'Task sheet',
    demo: 'Enlarge activity',
    stop: 'Stop',
    status: 'Presenting',
    notice: 'Processed on this device',
    guide: 'Controls',
    shortcuts: 'On the board, use arrows to step, Space for the timer, P to mark and Esc to exit.',
    fileClass: 'Download and share',
    report: 'Response summary',
    take: 'Use this step',
    join: 'Preview as a student',
    manual: 'Return to desk',
    nativeTip: 'Use subject tools on the original stage.',
    mode: 'Display options',
    tag: 'Class',
  },
}
export const dd365Lessons = {
  main: {
    id: '019',
    view: 'main',
    slug: 'old-harbour',
    area: 'explore',
    subject: {
      'zh-HK': '歷史與地理',
      en: 'Local history',
    },
    team: 2,
    doIt: {
      'zh-HK': '固定同一枚圖釘。拉動滑尺查看不同年代的海岸線，記下兩個年份。',
      en: 'Keep the pin still. Move the divider across the coastline and record two years.',
    },
    explain: {
      'zh-HK': '哪個年代的地圖最支持你的判斷？舊圖有甚麼地方仍難以確定？',
      en: 'Which map best supports your answer? What remains uncertain in the older map?',
    },
    expect: {
      'zh-HK': '一張標有年份和固定位置的疊圖',
      en: 'An overlay with dates and a fixed location',
    },
    limit: {
      'zh-HK': '舊圖或有定位誤差。保留圖幅、年代與來源，避免作精確地界判斷。',
      en: 'Historic maps may be misaligned. Retain sheet, date and source. Avoid precise boundary claims.',
    },
    title: {
      'zh-HK': '這裏曾經是海嗎？',
      en: 'Was This the Sea?',
    },
    ask: {
      'zh-HK': '今天站立的地方，在舊地圖中是哪裏？',
      en: 'Was the ground beneath your feet once open water?',
    },
    start: '',
    dark: false,
    accent: '#99450d',
    feature: false,
  },
}

export const dd365Files = {
  main_primary_1: {
    'zh-HK': '匯出圖卡與列印',
    en: 'Export or print a card',
  },
}
