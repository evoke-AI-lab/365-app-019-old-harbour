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
