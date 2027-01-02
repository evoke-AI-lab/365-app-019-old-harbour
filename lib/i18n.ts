import type { KeptButton, KeptState } from './kept-work'

// Every string the app shows, in both languages. Add a key to both; TypeScript reports one that is missing.

export type Locale = 'zh-HK' | 'en'

const zhHK = {
  loading: '正在準備課堂材料…', loadFailed: '未能載入課堂材料，請檢查連線。', retry: '重新載入', needsJs: '請啟用 JavaScript 再試。',
  back: '返回 {brand}',
  credit: 'AI 額度 剩 {percent}%',
  source: '在 GitHub 查看原始碼',
  newTab: '（在新分頁開啟）',
  promptLabel: '想問 AI 甚麼？',
  send: '傳送',
  stop: '停止',
  answer: '回應',
  aiCheck: 'AI 可能會出錯，使用前請先核對。',
  noCredit: '你現在沒有可用的 AI 額度',
  creditPage: '查看你的額度和原因',
  copyApp: '你可以在 GitHub 複製這個 App，用自己的 AI 服務（網址、金鑰和模型）執行。',
  aiPaused: 'AI 暫時停用',
  aiPausedWhy: '本網站這個月的 AI 預算已經用完，下個月會恢復。',
  aiOff: '這裏尚未開通 AI。',
  answerUnusable: 'AI 的回應不完整或不合用，請再試一次。',
  rateLimited: '太頻密，請稍後再試',
  usageUnavailable: '用量服務暫時未能使用，請稍後再試。',
  accountInactive: '這個帳戶已停用。',
  reload: '登入已過期，請重新載入頁面。',
  checkInput: '請檢查你輸入的內容：可能沒有填寫，或者太長。',
  error: '出現問題，請再試一次。',
  filesLabel: '附加檔案（可以不加）',
  filesKinds: '圖片、PDF、Word、PowerPoint 和 Excel（新舊版本）、RTF、OpenDocument、Pages、Keynote、Numbers、影片、文字檔，或整個資料夾。大小和數目不限。影片只看畫面，不聽聲音。',
  filesPrivacy: '檔案內容會傳送到 AI 服務。請先遮蓋學生的姓名和其他個人資料。',
  chooseFiles: '選擇檔案',
  chooseFolder: '選擇資料夾',
  dropFiles: '也可以把檔案或資料夾拖到這裏。',
  filesChosen: '已選 {count} 個檔案。AI 只知道編號，不知道檔案名稱，除非你在問題中寫出名稱。',
  removeFile: '移除 {name}',
  removeAllFiles: '全部移除',
  readingFiles: '正在讀第 {file} 個檔案，共 {files} 個。',
  notesOnFiles: '檔案較多，AI 會分開閱讀，已讀完 {notes} 部分。',
  filesUnreadable: '所選的檔案全部未能讀取，所以沒有問 AI。原因寫在每個檔案旁邊。',
  whyEmpty: '在這個檔案裏找不到可以讀取的文字或圖片。',
  whyUnsupported: '不支援這種檔案。如果是文件，請先存成 PDF；如果是壓縮檔，請先解壓，再加入裏面的檔案。',
  whyOldOffice: '這個檔案用了 1997 年之前的 Office 格式。請先用 Word、Excel 或 PowerPoint 開啟，再另存為新的格式或 PDF。',
  whyPassword: '這個檔案有密碼。請先移除密碼。',
  whyDamaged: '檔案損壞，或未能讀完。',
  whyPicture: '這個瀏覽器打不開這種圖片。請先存成 JPEG 或 PNG。',
  whyVideo: '這個瀏覽器播放不到這段影片。請先轉成 MP4（H.264）。',
  openFrom: '請由 {brand} 進入',
  openLink: '前往 {brand} 打開這個 App',
  notConfigured: '這個 App 尚未完成設定',
  whyNoText: '在這個檔案裏找不到文字，而這種檔案裏的圖片不會讀。如果有圖片，請先存成 PDF。',
  whyOldIwork: '這個檔案用了 2013 年之前的 Pages、Keynote 或 Numbers 格式。請先用較新的版本開啟並儲存，或者存成 PDF。',
  whySound: '這是錄音或音樂。這裏的 AI 只會讀和看，不會聽。',
  whyGoogle: '這只是 Google 文件的連結，裏面沒有內容。請先在 Google 下載為 Word、Excel、PowerPoint 或 PDF。',
  whyGoogleLink: '這只是 Google 服務的連結，裏面沒有內容。請先在 Google 開啟，再把需要的內容存成 PDF 或截圖。',
  whyTooLong: '這個檔案的文字太多，未能讀完。請先分成幾個較小的檔案。',
}

export type Key = keyof typeof zhHK

const en: Record<Key, string> = {
  loading: 'Preparing the activity…', loadFailed: 'Check the connection and try again.', retry: 'Reload', needsJs: 'Enable JavaScript and try again.',
  back: 'Back to {brand}',
  credit: 'AI credit {percent}% left',
  source: 'View the source on GitHub',
  newTab: ' (opens in a new tab)',
  promptLabel: 'What would you like to ask the AI?',
  send: 'Send',
  stop: 'Stop',
  answer: 'Answer',
  aiCheck: 'AI can be wrong. Check the answer before you use it.',
  noCredit: 'You have no AI credit to use at the moment',
  creditPage: 'See your credit, and why',
  copyApp: 'You can copy this app from GitHub and run it with your own AI service (its address, key and model).',
  aiPaused: 'AI is paused for now',
  aiPausedWhy: 'This site\'s AI budget for this month is used up; it comes back next month.',
  aiOff: 'AI is not switched on here yet.',
  answerUnusable: 'The AI\'s answer was incomplete or could not be used. Please try again.',
  rateLimited: 'Too many requests. Please try again shortly.',
  usageUnavailable: 'The usage service is not available at the moment. Please try again shortly.',
  accountInactive: 'This account is not active.',
  reload: 'Your session has expired. Please reload the page.',
  checkInput: 'Please check what you entered: something is missing or too long.',
  error: 'Something went wrong. Please try again.',
  filesLabel: 'Add files (optional)',
  filesKinds: 'Pictures, PDF, Word, PowerPoint and Excel (old and new), RTF, OpenDocument, Pages, Keynote, Numbers, videos, text files, or a whole folder. Any size and any number. A video is watched, not listened to.',
  filesPrivacy: 'What is in the files is sent to the AI service. Cover the names and other personal details of pupils first.',
  chooseFiles: 'Choose files',
  chooseFolder: 'Choose a folder',
  dropFiles: 'You can also drop files or a folder here.',
  filesChosen: 'Files chosen: {count}. The AI knows them by their numbers, and by name only if you write the name in your question.',
  removeFile: 'Remove {name}',
  removeAllFiles: 'Remove all',
  readingFiles: 'Reading file {file} of {files}.',
  notesOnFiles: 'There is a lot to read, so the AI reads it in parts. Parts read so far: {notes}.',
  filesUnreadable: 'None of the files could be read, so the AI was not asked. The reason is beside each file.',
  whyEmpty: 'No text or picture that can be read was found in this file.',
  whyUnsupported: 'This kind of file cannot be read. If it is a document, save it as a PDF first. If it is a zip or another archive, unpack it first and add the files in it.',
  whyOldOffice: 'This file is in a format of Office from before 1997. Open it in Word, Excel or PowerPoint first, and save it in the new format or as a PDF.',
  whyPassword: 'This file has a password. Remove the password first.',
  whyDamaged: 'The file is damaged, or could not be read to its end.',
  whyPicture: 'This browser cannot open this kind of picture. Save it as JPEG or PNG first.',
  whyVideo: 'This browser cannot play this video. Convert it to MP4 (H.264) first.',
  openFrom: 'Please open this app from {brand}',
  openLink: 'Open this app from {brand}',
  notConfigured: 'This app is not set up yet',
  whyNoText: 'No text was found in this file, and pictures in this kind of file are not read. If it has some, save it as a PDF first.',
  whyOldIwork: 'This file is in a format of Pages, Keynote or Numbers from before 2013. Open and save it in a newer version first, or save it as a PDF.',
  whySound: 'This is a sound recording or music. The AI here reads and looks, but does not listen.',
  whyGoogle: 'This is only a link to a Google file, with nothing in it. Download it from Google as Word, Excel, PowerPoint or PDF first.',
  whyGoogleLink: 'This is only a link to something at Google, with nothing in it. Open it there first, and save what you need as a PDF or a screenshot.',
  whyTooLong: 'There is more text in this file than can be read. Split it into smaller files first.',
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

/**
 * What an app that keeps work (lib/kept-work.ts) says of it: each state, each button with what it asks first, and the two of the choice
 * in `two`. The button is the one that `button()` gives.
 */
export const keptWords: Record<KeptState | KeptButton | `${KeptButton}Ask` | 'elsewhereAsk' | 'chooseHere' | 'chooseAccount', Record<Locale, string>> = {
  off: { 'zh-HK': '作品只留在本頁。離開前請儲存作品檔。', en: 'Work stays on this page. Save a file before leaving.' },
  unseen: {
    'zh-HK': '你的 365 帳戶內有這個 App 的作品，但暫時未能載入，本頁會再嘗試。如已在本頁開始寫，請先儲存作品檔。',
    en: 'Your 365 account has work from this app, but it could not be loaded yet. This page will try again. If you have already started writing here, save a file first.',
  },
  left: {
    'zh-HK': '你的 365 帳戶內仍有這個 App 的作品。本頁之後的更改不再保留，離開前請儲存作品檔。',
    en: 'Your 365 account still has work from this app. Changes on this page are no longer kept. Save a file before leaving.',
  },
  saving: { 'zh-HK': '正在保留…', en: 'Keeping…' },
  kept: { 'zh-HK': '已保留在這部裝置。請不時儲存作品檔作備份。', en: 'Kept on this device. Save a file now and then as a backup.' },
  both: { 'zh-HK': '已保留在這部裝置和你的 365 帳戶。請不時儲存作品檔作備份。', en: 'Kept on this device and in your 365 account. Save a file now and then as a backup.' },
  account: { 'zh-HK': '已保留在你的 365 帳戶，這部裝置沒有副本。', en: 'Kept in your 365 account, with no copy on this device.' },
  two: {
    'zh-HK': '這裏的作品與 365 帳戶內的不同。請選擇繼續使用哪一份；另一份會被取代，請先儲存作品檔。',
    en: 'The work here and the work in your 365 account differ. Choose which one to go on with. It replaces the other, so save a file first.',
  },
  failed: { 'zh-HK': '未能保留。離開前請儲存作品檔。', en: 'Your work could not be kept. Save a file before leaving.' },
  elsewhere: {
    'zh-HK': '保留的作品已在另一個分頁改動，本頁不再自動保留。請儲存作品檔，或重新載入。',
    en: 'The kept work was changed in another tab, so this page keeps no more. Save a file, or reload.',
  },
  elsewhereAsk: {
    'zh-HK': '這個瀏覽器保留的可能是另一分頁較新的作品。要刪除那份作品嗎？請先儲存本頁的作品檔。',
    en: 'This browser may have newer work from another tab. Delete that copy? Save a file of this page first.',
  },
  unreadable: {
    'zh-HK': '未能讀取之前保留的作品。如要重新保留，請先刪除它。',
    en: 'The work that was kept cannot be read. To start again, delete it first.',
  },
  keep: { 'zh-HK': '在這部裝置保留', en: 'Keep on this device' },
  keepAsk: {
    'zh-HK': '請只在自己的裝置上保留。下次在這個瀏覽器開啟時，作品會自動出現。使用同一帳戶的人會看到它，這個網站的其他 App 亦可讀取，所以不要寫下私人資料。瀏覽器可能會清除作品，請另存作品檔作備份。',
    en: 'Only on your own device. Your work will be here the next time you open this page in this browser. Anyone who uses the same account will see it, and other apps on this website can read it, so write nothing private. The browser may clear it: save a file as a backup.',
  },
  keepBoth: { 'zh-HK': '在這部裝置及 365 帳戶保留', en: 'Keep here and in my 365 account' },
  keepBothAsk: {
    'zh-HK': '作品會保留在這部裝置，並存入你的 365 帳戶，讓你在其他裝置繼續。請只在自己的裝置上這樣做。使用同一帳戶的人會看到並可更改它，這個網站的其他 App 亦可讀取，營運 365 的人員技術上亦能讀取，所以不要寫下私人資料。作品會一直保留，直至你在這裏或 365 的「設定」刪除。請另存作品檔作備份。',
    en: 'Your work is kept on this device and in your 365 account, so that you can go on with it on another one. Only on your own device. Anyone who uses the same account can see and change it, other apps on this website can read it, and so can the people who run 365, so write nothing private. It stays until you delete it here or in the settings of 365. Save a file as a backup.',
  },
  forget: { 'zh-HK': '不再保留', en: 'Stop keeping' },
  forgetAsk: {
    'zh-HK': '要刪除這部裝置上保留的作品嗎？本頁的作品不受影響，離開前請儲存作品檔。',
    en: 'Delete the work kept on this device? What is on this page stays. Save a file before leaving.',
  },
  forgetHere: { 'zh-HK': '從這部裝置移除', en: 'Remove from this device' },
  forgetHereAsk: {
    'zh-HK': '要移除這部裝置上的副本嗎？365 帳戶內的作品會保留。',
    en: 'Remove the copy on this device? The work in your 365 account stays.',
  },
  forgetAccount: { 'zh-HK': '從 365 帳戶刪除', en: 'Delete from my 365 account' },
  forgetAccountAsk: {
    'zh-HK': '要刪除 365 帳戶內的作品嗎？本頁的作品不受影響，離開前請儲存作品檔。',
    en: 'Delete the work in your 365 account? What is on this page stays. Save a file before leaving.',
  },
  chooseHere: { 'zh-HK': '用這裏的作品', en: 'Use the work here' },
  chooseAccount: { 'zh-HK': '用 365 帳戶的作品', en: 'Use the one in my account' },
}

// The two languages of the shared desk and the authored task prompts.
export const dd365Texts = {
  'zh-HK': {
    leadIn: '課堂安排',
    clarify: '學生卡住時',
    exitCheck: '離堂前',
    planExtra: '按時長帶領、追問及評估',
    overlayTrial: '開啟疊圖實驗',
    notebookName: '我的練習',
    bookName: '插圖冊',
    practiceHint: '插圖冊與練習答案分開儲存。核對和解析不會傳給老師。',
    numberScope: '派題會帶入這組數值。筆畫、練習和答案不會傳送。',
    customActivity: '按題目所示的數值推算，只改一項數值再比較。',
    storyName: '紙偶故事',
    filmName: '剪接室電影',
    storySeparate: '故事和電影分開儲存。請返回相應的片場開啟作品。',
    alsoOpen: '還有另一份作品未儲存',
    evidenceFull: '證據欄空間不足。請先縮短原有文字。',
    useReading: '帶入這次觀察',
    quick: '回答',
    lab: '探究',
    labTitle: '我的探究',
    lessonPlan: '教師教案',
    planPrint: '預覽及下載教案',
    coaching: '帶領方法',
    tryLocal: '另開學生頁試做',
    openPrompt: '回到題目',
    drafts: '尚未儲存的回答',
    myTask: '老師的題目',
    otherStep: '切換題目',
    optional: '選填',
    moreEvidence: '補充做法和證據',
    returnFile: '請經老師指定的渠道交回這份 PDF。',
    checkProject: '請到「下載項目」查看最新的作品檔。若已取消，請重新儲存。',
    checkResponse: '請先在「下載項目」找到這份功課 PDF。取消了下載？請再試一次。',
    confirmed: '已找到作品檔',
    confirmPdf: '已找到這份 PDF',
    stillWorking: '尚未儲存',
    checked: '已確認保留這個版本。',
    returnNotice: '請將這份 PDF 交給老師。',
    noAuto: '離開前請儲存進度。下次按「開啟舊作」選取作品檔。',
    privateReturn: '只會下載這一題的回答。其他題目的草稿保留在本頁。',
    startHere: '開始試驗',
    labWrite: '記下發現',
    typeGame: '遊戲',
    typeStudio: '創作實驗',
    typeTool: '學習工具',
    typeLab: '探究實驗室',
    caseLabel: '題號',
    answersOnly: '作品和功課分開儲存。',
    checkEdit: '這份回答有新改動，請重新下載。',
    again: '稍後確認',
    reviewOnly: '這份功課只供閱讀比較。',
    privateSave: '作品檔留給自己，下次可在這裏繼續。',
    pendingHint: '尚有未儲存的內容。離開前請保留最新版本。',
    typedTask: '以下是舊作的題目，活動畫面維持不變。',
    outOfStep: '另一個題目',
    legacyPrompt: '舊作沒有題目。開啟後請核對目前題目。',
    assignmentNote: '學生頁會固定顯示這一步。投影轉頁不會替學生更改功課。',
    previewTitle: '列印預覽',
    printBack: '返回',
    saveHTML: '下載 HTML',
    noPrint: '未能開啟列印視窗。請直接下載 PDF。',
    printHint: '可直接下載圖像版 PDF。如需選取文字，請下載 HTML 或使用系統列印。',
    systemPrint: '系統列印',
    savePDF: '下載 PDF',
    pdfError: '未能建立 PDF。請下載 HTML，以瀏覽器開啟後列印。',
    moveHere: '轉至本頁',
    moveHint: '將投影移至本頁，保留步驟、計時及筆畫。',
    circleTopic: '預設課題 · 圓與直線（弦長）',
    presetScope: '按目前題號的原始設定派題。自訂數值、筆畫和學生答案會留在本頁。',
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
    desk: '教師備課',
    close: '關閉',
    return: '返回活動',
    done: '完成',
    lang: '切換課堂工具語言至英文',
    language: 'EN',
    frameOnly: '課堂工具已切換為繁體中文，原有教材保留原文。',
    fullLang: '已切換至繁體中文。',
    room: '教師桌',
    plan: '教案',
    send: '派題',
    review: '看功課',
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
    blocked: '視窗未能開啟。請選「投影題目」在本頁投影。',
    onPage: '結束後返回本頁活動。',
    showWork: '示範目前作品',
    showWorkHint: '這會顯示作品現有內容。請先檢查姓名、相片和答案。',
    nativeGuide: '原有教學指引',
    more: '教學提示與資料',
    expected: '學習成果',
    check: '課前留意',
    choose: '指定學生步驟',
    handout: '另存網頁版任務紙',
    print: '預覽任務紙與 PDF',
    assignBody: '學生開啟後會看見所選步驟，然後進入相同的活動示例。',
    link: '複製題目連結',
    qr: '學生題目二維碼',
    noLink: '本機版可另開學生頁試做，或下載任務紙。其他裝置請使用學校入口。',
    noState: '只分享活動、題號和步驟。學生不會看到這裏的作品或回答。',
    copied: '已複製題目連結。',
    selectLink: '請複製已選取的網址。',
    openTask: '開始活動',
    safety: '不含作答資料',
    taskHint: '先完成活動，再按「回答」寫下發現。下載功課 PDF 後，按老師指定的方法交回。',
    filesTitle: '我的作品與功課',
    work: '匯出作品',
    continue: '留給自己，下次繼續',
    save: '儲存進度',
    open: '開啟舊作',
    solo: '交給老師',
    card: '回答與交功課',
    cardHint: '看題目，寫下發現，下載功課 PDF。',
    fileHint: '作品檔可在這裏重新編輯，可能包含私人資料。功課 PDF 只收錄題目和回答。',
    noFile: '這個活動可下載書面回答。',
    tip: '本頁不會自動儲存或交功課。',
    safe: '請勿填寫姓名或個人資料。',
    a0: '我的回答',
    a1: '我怎樣試',
    a2: '我看到的證據',
    ph0: '我認為……因為……',
    ph1: '我試過……',
    ph2: '我看到……',
    openCard: '開啟之前的回答',
    downloadCard: '下載功課 PDF',
    printCard: '預覽',
    workCard: '請自行將原來的 PDF 交給老師。它不包含相片、錄音或可編輯的作品。',
    numberedCard: 'Safari 加上編號的副本（如 .dd365card-2）可直接開啟，毋須改名。',
    nothing: '請先寫下你的回答。',
    wrong: '請選取本活動下載的功課 PDF 或舊版回答檔。',
    replace: '取代這一題的回答？',
    replaceHint: '未儲存的文字將被取代。其他題目和作品不會改變。',
    confirm: '確認取代',
    ready: '已建立下載，請檢查下載資料夾。',
    opened: '已開啟回答。',
    reviewStudents: '比較學生的回答',
    unrecordedPrompt: '這份舊作沒有記錄題目。',
    restoreStepHint: '將開啟以下題目和回答。活動畫面維持不變。',
    reviewTitle: '比較學生的回答',
    collect: '開啟學生功課',
    moreCards: '再加入',
    how: '學生按「回答」下載功課 PDF，經學校原有渠道交回。可直接閱讀 PDF，或一次選取多份在這裏比較。',
    accepts: '可讀取本活動的原始功課 PDF 和舊版回答檔，最多 50 份。列印或轉存後的 PDF 只能閱讀。關閉分頁後清除。',
    loaded: '已讀取',
    omit: '未能加入',
    badGroup: '請核對活動和檔案。每次最多 50 份，請使用原始功課 PDF。',
    clearGroup: '清除這批回應',
    areYouSure: '從本頁清除全部回應？',
    stillThere: '原來下載的檔案不會刪除。',
    clear: '清除',
    blank: '未填寫',
    side: '選兩份並排閱讀',
    response: '回答',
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
    report: '功課摘要',
    take: '用此步驟開始',
    join: '學生預覽',
    manual: '返回教師桌',
    nativeTip: '學科工具可在原有工作區使用。',
    mode: '顯示選項',
    tag: '課堂',
  },
  en: {
    leadIn: 'How to run it',
    clarify: 'If pupils get stuck',
    exitCheck: 'Before pupils leave',
    planExtra: 'Pacing, prompts and assessment',
    overlayTrial: 'Open overlay experiment',
    notebookName: 'My practice',
    bookName: 'Diagram book',
    practiceHint: 'Save diagram books and practice answers separately. Checking and explanations stay private.',
    numberScope: 'The task includes these values. Drawings, practice and answers stay private.',
    customActivity: 'Use the values on this question. Change one variable at a time.',
    storyName: 'Puppet story',
    filmName: 'Edited film',
    storySeparate: 'Save the story and edited film separately. Open each in the studio where you made it.',
    alsoOpen: 'Another project still needs saving',
    evidenceFull: 'Shorten your existing evidence to make room.',
    useReading: 'Include this observation',
    quick: 'Answer',
    lab: 'Explore',
    labTitle: 'My investigation',
    lessonPlan: 'Teaching plan',
    planPrint: 'Preview lesson plan',
    coaching: 'How to lead',
    tryLocal: 'Try in a student tab',
    openPrompt: 'Back to question',
    drafts: 'Unsaved responses',
    myTask: 'My task',
    otherStep: 'Change question',
    optional: 'Optional',
    moreEvidence: 'Add method and evidence',
    returnFile: 'Return this PDF through your usual school channel.',
    checkProject: 'Check Downloads for the latest project. Save again if you cancelled.',
    checkResponse: 'Find this PDF in Downloads. If you cancelled, try again.',
    confirmed: 'I found the file',
    confirmPdf: 'I found the PDF',
    stillWorking: 'Unsaved',
    checked: 'This copy is confirmed.',
    returnNotice: 'Now send the file to your teacher.',
    noAuto: 'Save before leaving. Use Open project next time.',
    privateReturn: 'Only this question is downloaded. Other drafts stay in the tab.',
    startHere: 'Try it',
    labWrite: 'Record a finding',
    typeGame: 'Game',
    typeStudio: 'Creative studio',
    typeTool: 'Learning tool',
    typeLab: 'Learning lab',
    caseLabel: 'Case',
    answersOnly: 'Project and response are saved separately.',
    checkEdit: 'The response changed. Download a new copy.',
    again: 'Later',
    reviewOnly: 'Review only.',
    privateSave: 'Keep the project file for your next visit.',
    pendingHint: 'Save your latest changes before leaving.',
    typedTask: 'Showing the prompt from a saved response. The activity stays as it was.',
    outOfStep: 'Different question',
    legacyPrompt: 'This old file has no question. Verify the current task after opening.',
    assignmentNote: 'Student tabs keep the assigned step when the board advances.',
    previewTitle: 'Print preview',
    printBack: 'Back',
    saveHTML: 'Save HTML',
    noPrint: 'Could not open a print dialog. Save the PDF instead.',
    printHint: 'The PDF is an image. For selectable text, save HTML or use system print.',
    systemPrint: 'Print',
    savePDF: 'Save PDF',
    pdfError: 'Could not create a PDF. Open the saved HTML in a browser to print it.',
    moveHere: 'Move here',
    moveHint: 'Move the board here with its step, timer and marks.',
    circleTopic: 'Preset · Circle and line (chord length)',
    presetScope: 'Assigns the original case. Custom values, drawing and responses stay here.',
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
    desk: 'For teachers',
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
    blocked: 'Window unavailable. Choose Present to use this page.',
    onPage: 'Return to this activity after presenting.',
    showWork: 'Show current work',
    showWorkHint: 'The current work will be visible. Check names, photos and answers first.',
    nativeGuide: 'Activity guide',
    more: 'Notes and sources',
    expected: 'Outcome',
    check: 'Before class',
    choose: 'Start at',
    handout: 'Save HTML sheet',
    print: 'Preview task sheet',
    assignBody: 'Students see the chosen prompt, then enter the same example.',
    link: 'Copy task link',
    qr: 'Student task QR code',
    noLink: 'Try a student tab or save a sheet here. Use the school site on other devices.',
    noState: 'Only the activity, case and step are shared. Work and responses stay private.',
    copied: 'Link copied.',
    selectLink: 'Copy the selected address.',
    openTask: 'Start activity',
    safety: 'No responses included',
    taskHint: 'Try the activity, then open Answer. Download your PDF and return it as instructed.',
    filesTitle: 'My work',
    work: 'Export work',
    continue: 'Continue later',
    save: 'Save progress',
    open: 'Open project',
    solo: 'For my teacher',
    card: 'My response',
    cardHint: 'Read the question, respond and save a PDF.',
    fileHint: 'Projects may contain private media. Response PDFs include only the question and your answers.',
    noFile: 'You can download a written response.',
    tip: 'No autosave or automatic submission.',
    safe: 'Leave out names and personal details.',
    a0: 'My answer',
    a1: 'What I tried',
    a2: 'My evidence',
    ph0: 'I think … because …',
    ph1: 'I tried …',
    ph2: 'I observed …',
    openCard: 'Open a response',
    downloadCard: 'Download PDF',
    printCard: 'Preview',
    workCard: 'Return the original PDF yourself. It contains no project, photos or voice recordings.',
    numberedCard: 'You can open numbered Safari copies such as .dd365card-2 without renaming them.',
    nothing: 'Write your answer first.',
    wrong: 'Choose a response PDF or legacy response from this activity.',
    replace: 'Replace this answer?',
    replaceHint: 'Unsaved text for this question will be replaced. Other tasks and projects stay intact.',
    confirm: 'Replace',
    ready: 'Download started. Check your Downloads.',
    opened: 'Response opened.',
    reviewStudents: 'Compare student responses',
    unrecordedPrompt: 'The original question was not recorded.',
    restoreStepHint: 'Open these answers with the following prompt. The activity itself stays in place.',
    reviewTitle: 'Compare responses',
    collect: 'Open student work',
    moreCards: 'Add more',
    how: 'Pupils download a PDF in Answer and return it through the usual school channel. Read the PDF or select several originals here to compare.',
    accepts:
      'Up to 50 original response PDFs or older responses from this activity. Reprinted PDFs are for reading only. Cleared when the tab closes.',
    loaded: 'Loaded',
    omit: 'Skipped',
    badGroup: 'Check activity and original files. Up to 50 responses per session.',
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


// Author the linked activities here. A public day is presentation, the stable key travels in saved work.
import slot from '../lesson/release.json'

type Pair = Record<Locale, string>
type Task = {
  code: string, target: string, topic: Pair, ask: Pair, doIt: Pair, explain: Pair, expect: Pair, coach: Pair[],
  timing: Record<'5'|'10'|'20'|'probe'|'exit', Pair>
}
type Profile = {
  title: Pair, description: Pair, accent: string, subjectKey: string, subject: Pair, team: 1|2|3,
  limit: Pair, words: Record<string, Pair>, tasks: Task[]
}
export const activity: Profile = {
  "title": {
    "zh-HK": "我的香港小花園",
    "en": "My Little Hong Kong"
  },
  "description": {
    "zh-HK": "聽粵語導賞，逐張細看 48 處香港地標的照片。每站答對五題蓋印，收集立體模型，佈置花園和製作明信片。",
    "en": "Explore 48 Hong Kong landmarks in Cantonese photo tours. Solve five questions per site to collect stamps and 3D miniatures, then design a garden postcard."
  },
  "subjectKey": "cross",
  "subject": {
    "zh-HK": "歷史與地理",
    "en": "History and geography"
  },
  "team": 2,
  "limit": {
    "zh-HK": "模型和位置經簡化，花園是自由構圖。分清照片日期、事件年份和舊址。舊圖配準有誤差，保留未能判斷的地方。",
    "en": "Models and pins are approximate. The garden is imaginary. Separate photo dates, event dates and former locations. Keep uncertainty visible when reading old maps."
  },
  "accent": "#106a61",
  "words": {},
  "tasks": [
    {
      "code": "garden",
      "topic": {
        "zh-HK": "海濱花園",
        "en": "Harbour garden"
      },
      "ask": {
        "zh-HK": "你會用哪一項證據，為第一件收藏寫下故事？",
        "en": "Which clue could tell the story of your first miniature?"
      },
      "doIt": {
        "zh-HK": "在花園拖動模型轉向。在導賞中暫停並放大照片，找出與模型相同的特徵。",
        "en": "Drag the miniature in the garden to turn it. Pause the tour and enlarge a photo to find matching details."
      },
      "explain": {
        "zh-HK": "按「播放導賞」看完五段，或分段閱讀。答對五題蓋印。遇到疑難，可按「重溫片段」。",
        "en": "Choose Watch tour or read the five scenes. Solve five questions to earn a stamp. Use Review scene for clues."
      },
      "expect": {
        "zh-HK": "一枚有照片和史料支持的印章",
        "en": "One stamp backed by a photograph and a record"
      },
      "coach": [
        {
          "zh-HK": "在花園選一座建築，或按名稱旁的箭頭。已進入導賞的話，先看看第一段。",
          "en": "Choose a building in the garden or use the arrows beside its name. If a tour is open, look at the first scene."
        },
        {
          "zh-HK": "在花園拖動模型轉向。在導賞中暫停並放大照片，找出與模型相同的特徵。",
          "en": "Drag the miniature in the garden to turn it. Pause the tour and enlarge a photo to find matching details."
        },
        {
          "zh-HK": "按「播放導賞」看完五段，或分段閱讀。答對五題蓋印。遇到疑難，可按「重溫片段」。",
          "en": "Choose Watch tour or read the five scenes. Solve five questions to earn a stamp. Use Review scene for clues."
        }
      ],
      "target": "#gardenView",
      "timing": {
        "5": {
          "zh-HK": "找出尖沙咀鐘樓，放大 1916 年的車站照片。請學生指出路軌。",
          "en": "Find the Clock Tower and enlarge the 1916 photograph. Ask pupils to point to the tracks."
        },
        "10": {
          "zh-HK": "兩人輪流轉動模型和判讀舊照。觀看或閱讀五段導賞，回答五題。重溫其中一段，指出支持答案的線索。",
          "en": "Take turns rotating the model and inspecting the photograph. Watch or read the tour, solve five questions and replay the evidence for one answer."
        },
        "20": {
          "zh-HK": "比較兩座不同年代的建築。按「換景」，調整大小和轉向，用小徑連起收藏，在明信片寫下一項發現。",
          "en": "Compare buildings from two periods. Choose Scenes, resize and turn the pieces, add a path and share one finding on the postcard."
        },
        "probe": {
          "zh-HK": "模型的哪些部分只能當作提示？",
          "en": "What parts of a miniature are only hints?"
        },
        "exit": {
          "zh-HK": "展示花園，指出一個可在照片核對的細節。",
          "en": "Show the garden and name one detail you verified in a photograph."
        }
      }
    },
    {
      "code": "find",
      "topic": {
        "zh-HK": "地標地圖",
        "en": "Landmark map"
      },
      "ask": {
        "zh-HK": "圖釘代表今天的建築，還是已經改變的地方？",
        "en": "Does the pin show a present building or a place that has changed?"
      },
      "doIt": {
        "zh-HK": "在地圖放大紅色圖釘附近的位置。若已進入導賞，看看照片有甚麼位置線索。",
        "en": "Zoom around the red map pin. If a tour is open, look for a clue to the location in the photograph."
      },
      "explain": {
        "zh-HK": "按「照片與出處」，分辨照片日期和事件年份。用這兩項資料解釋你的答案。",
        "en": "Open Photo credits and distinguish the photo date from the event date. Use both to explain your answer."
      },
      "expect": {
        "zh-HK": "一個有位置和年代的觀察",
        "en": "An observation tied to a place and time"
      },
      "coach": [
        {
          "zh-HK": "看清地點名稱。想找另一處，可從導賞返回地圖，在選單找「舊九龍火車站」。",
          "en": "Check the place name. To try a different site, return to the map and choose Former Kowloon Terminus."
        },
        {
          "zh-HK": "在地圖放大紅色圖釘附近的位置。若已進入導賞，看看照片有甚麼位置線索。",
          "en": "Zoom around the red map pin. If a tour is open, look for a clue to the location in the photograph."
        },
        {
          "zh-HK": "按「照片與出處」，分辨照片日期和事件年份。用這兩項資料解釋你的答案。",
          "en": "Open Photo credits and distinguish the photo date from the event date. Use both to explain your answer."
        }
      ],
      "target": "#pickLandmark",
      "timing": {
        "5": {
          "zh-HK": "選尖沙咀鐘樓和舊九龍火車站，核對兩枚圖釘和 1916 年照片。",
          "en": "Compare the Clock Tower and old terminus pins against the 1916 photograph."
        },
        "10": {
          "zh-HK": "找出啟德機場和啟德主場館。先說明兩張照片分別記錄哪個時期。",
          "en": "Find Kai Tak Airport and Kai Tak Stadium. Identify the period each image records."
        },
        "20": {
          "zh-HK": "在紅館的線索下開啟「比較舊地圖」，固定圖釘，調查海岸線如何改變。",
          "en": "Choose Old maps under the Coliseum clue. Keep the pin still and investigate the changing shoreline."
        },
        "probe": {
          "zh-HK": "圖釘和實際建築範圍有何分別？",
          "en": "How does a pin differ from the actual building footprint?"
        },
        "exit": {
          "zh-HK": "指出一處舊址，說明還需甚麼資料才能確定今天的情況。",
          "en": "Identify a former site. What more would establish its present condition?"
        }
      }
    },
    {
      "code": "album",
      "topic": {
        "zh-HK": "印章簿",
        "en": "Stamp book"
      },
      "ask": {
        "zh-HK": "你的收藏能講述香港哪兩段不同的歷史？",
        "en": "Which two periods in Hong Kong can your collection tell us about?"
      },
      "doIt": {
        "zh-HK": "看看收藏名稱和蓋印年份。先挑一件想探索的建築，完成教學後再按下它。",
        "en": "Look at the names and stamped dates. Decide which building to explore and open it after the guide."
      },
      "explain": {
        "zh-HK": "按「尋找下一枚」繼續探索，或選一件已蓋印的收藏放進花園。寄語和佈置都可儲存。",
        "en": "Choose Find the next stamp or open a stamped landmark to place it in your garden. Save your message and layout together."
      },
      "expect": {
        "zh-HK": "兩枚能說出年份所指事件的印章",
        "en": "Two stamps with the events behind their dates"
      },
      "coach": [
        {
          "zh-HK": "在主題選單選一組，例如「城市天際線」。按「只看已收集」可以篩選印章。",
          "en": "Choose a set such as The skyline. Collected only filters your stamps."
        },
        {
          "zh-HK": "看看收藏名稱和蓋印年份。先挑一件想探索的建築，完成教學後再按下它。",
          "en": "Look at the names and stamped dates. Decide which building to explore and open it after the guide."
        },
        {
          "zh-HK": "按「尋找下一枚」繼續探索，或選一件已蓋印的收藏放進花園。寄語和佈置都可儲存。",
          "en": "Choose Find the next stamp or open a stamped landmark to place it in your garden. Save your message and layout together."
        }
      ],
      "target": "#albumTheme",
      "timing": {
        "5": {
          "zh-HK": "比較同一組兩個輪廓，找出最有辨識度的部分。",
          "en": "Compare two silhouettes in one set and find their most distinctive features."
        },
        "10": {
          "zh-HK": "找兩個事件年份。分辨何者表示開幕、重建或用途改變。",
          "en": "Pick two dates and distinguish openings, rebuilding and changes of use."
        },
        "20": {
          "zh-HK": "按主題設計花園，收起不需要的建築，寫寄語並匯出明信片。另存可重開的作品檔。",
          "en": "Make a themed garden. Remove unwanted pieces, add a message and export a postcard. Save a separate editable file."
        },
        "probe": {
          "zh-HK": "為甚麼收起模型後仍應保留印章？",
          "en": "Why should removing a miniature leave the stamp intact?"
        },
        "exit": {
          "zh-HK": "展示兩件收藏，分別解釋印章年份的意思。",
          "en": "Show two miniatures and explain each stamp date."
        }
      }
    },
    {
      "code": "map",
      "topic": {
        "zh-HK": "舊圖疊合",
        "en": "Overlay the maps"
      },
      "ask": {
        "zh-HK": "香港體育館今天的位置，在 1947 年圖上是甚麼？",
        "en": "What is shown at the present site of the Hong Kong Coliseum on the 1947 map?"
      },
      "doIt": {
        "zh-HK": "左右拖動滑尺，讓分界線越過紅色圖釘。找出 1947 年圖的英文地名和岸線。",
        "en": "Slide the divider across the red pin. Find a place name and the shoreline on the 1947 sheet."
      },
      "explain": {
        "zh-HK": "打開「核對路口」。換一個路口後，圖上位置的差距有何不同？這會怎樣影響近岸的判讀？",
        "en": "Open Check alignment. Do the offsets change at another junction? How might that affect a reading near a shore?"
      },
      "expect": {
        "zh-HK": "同一地點的兩幅圖證",
        "en": "Two map details at one place"
      },
      "coach": [
        {
          "zh-HK": "選香港體育館，先看現代示意圖。猜猜同一位置在舊圖上是甚麼。",
          "en": "Select the Coliseum. Look at the modern model and predict what an older sheet will show."
        },
        {
          "zh-HK": "左右拖動滑尺，讓分界線越過紅色圖釘。找出 1947 年圖的英文地名和岸線。",
          "en": "Slide the divider across the red pin. Find a place name and the shoreline on the 1947 sheet."
        },
        {
          "zh-HK": "打開「核對路口」。換一個路口後，圖上位置的差距有何不同？這會怎樣影響近岸的判讀？",
          "en": "Open Check alignment. Do the offsets change at another junction? How might that affect a reading near a shore?"
        }
      ],
      "target": "#site",
      "timing": {
        "5": {
          "zh-HK": "先用 1947 年圖及現代示意圖作預測和核對。請學生指出紅色圖釘的位置。",
          "en": "Predict and check with the 1947 sheet and the model. Ask pupils to point to the fixed pin."
        },
        "10": {
          "zh-HK": "兩人一組，一人移動分界線，另一人追蹤岸線。交換角色後核對一個路口。",
          "en": "One pupil moves the divider while a partner follows the shore. Swap roles and check a junction."
        },
        "20": {
          "zh-HK": "比較三個路口的差距，再選近岸地點，開啟不同大小的參考圈，討論哪些判讀容易改變。",
          "en": "Check all three junctions. Select a coastal site and vary the circle radius. Discuss which readings could change."
        },
        "probe": {
          "zh-HK": "紙圖上的路口中心為甚麼未必完全重合？",
          "en": "Why might a junction appear at slightly different positions?"
        },
        "exit": {
          "zh-HK": "指出圖釘、岸線和一個可用來核對位置的路口。",
          "en": "Identify the pin, the shore and a junction that can help check alignment."
        }
      }
    },
    {
      "code": "story",
      "topic": {
        "zh-HK": "逐年判讀",
        "en": "Read by year"
      },
      "ask": {
        "zh-HK": "逐幅查看，哪些記號支持你對圖釘位置的判讀？",
        "en": "Which marks on each sheet support your reading at the pin?"
      },
      "doIt": {
        "zh-HK": "每幅圖選一項判讀。把工程標記和陸地分開，證據不足時選「未能判斷」。",
        "en": "Classify each sheet. Distinguish a works mark from land and choose Unclear if evidence is weak."
      },
      "explain": {
        "zh-HK": "寫下一項文字或線條作為理由。可按「標示線索」圈出它。甚麼地方仍有疑問？",
        "en": "Describe a label or line that explains your choice. Use Mark a clue to show it. What is still uncertain?"
      },
      "expect": {
        "zh-HK": "四幅地圖的判讀紀錄",
        "en": "Four dated observations"
      },
      "coach": [
        {
          "zh-HK": "先選 1892 年圖。沿街道追蹤岸線，想想空白處能否證明是海。",
          "en": "Open 1892. Trace streets towards the shore. Can blank space alone prove that there was water?"
        },
        {
          "zh-HK": "每幅圖選一項判讀。把工程標記和陸地分開，證據不足時選「未能判斷」。",
          "en": "Classify each sheet. Distinguish a works mark from land and choose Unclear if evidence is weak."
        },
        {
          "zh-HK": "寫下一項文字或線條作為理由。可按「標示線索」圈出它。甚麼地方仍有疑問？",
          "en": "Describe a label or line that explains your choice. Use Mark a clue to show it. What is still uncertain?"
        }
      ],
      "target": "[data-act=\"inspect:0\"]",
      "timing": {
        "5": {
          "zh-HK": "比較 1947 和 1963 年的文字及岸線，每幅圖記下一項線索。",
          "en": "Compare labels and shores in 1947 and 1963. Record one clue per sheet."
        },
        "10": {
          "zh-HK": "逐年判讀四圖，請同學解釋一項工程標記和一處空白。",
          "en": "Read all four sheets. Ask pupils to explain a works mark and a blank area."
        },
        "20": {
          "zh-HK": "兩人獨立判讀香港體育館和天文台兩個位置，再交換線索，保留無法解決的分歧。",
          "en": "Read both the Coliseum and Observatory sites independently, swap clues and keep unresolved disagreements."
        },
        "probe": {
          "zh-HK": "RECLAMATION IN PROGRESS 這行字能證明甚麼？不能證明甚麼？",
          "en": "What can RECLAMATION IN PROGRESS establish? What does it leave open?"
        },
        "exit": {
          "zh-HK": "指出一項岸線證據，並說明一個不能單憑這幅圖判斷的問題。",
          "en": "Identify one shoreline clue and one question this sheet cannot settle."
        }
      }
    },
    {
      "code": "book",
      "topic": {
        "zh-HK": "證據冊",
        "en": "Evidence book"
      },
      "ask": {
        "zh-HK": "哪兩幅圖最能收窄變化的時段？",
        "en": "Which two maps narrow the interval of change most?"
      },
      "doIt": {
        "zh-HK": "寫下兩幅圖的年份和記號，解釋它們如何支持或限制你的推論。",
        "en": "Give both sheet years and map clues. Explain how they support or limit your claim."
      },
      "explain": {
        "zh-HK": "記下仍未能判斷的地方。若要確認工程完成日期，還須查閱哪些資料？",
        "en": "Keep unresolved locations in your notes. What other source could establish a completion date?"
      },
      "expect": {
        "zh-HK": "附年份和限制的證據卡",
        "en": "An evidence card with years and limits"
      },
      "coach": [
        {
          "zh-HK": "由四幅圖中選取較早和較後的圖證。若沒有紀錄，先到「逐年判讀」查看。",
          "en": "Choose earlier and later evidence. If there are no readings, visit Read maps first."
        },
        {
          "zh-HK": "寫下兩幅圖的年份和記號，解釋它們如何支持或限制你的推論。",
          "en": "Give both sheet years and map clues. Explain how they support or limit your claim."
        },
        {
          "zh-HK": "記下仍未能判斷的地方。若要確認工程完成日期，還須查閱哪些資料？",
          "en": "Keep unresolved locations in your notes. What other source could establish a completion date?"
        }
      ],
      "target": "#datesPair",
      "timing": {
        "5": {
          "zh-HK": "選兩個年份，口述較早和較後兩幅圖的差別，寫下仍有的疑問。",
          "en": "Choose two years, describe the difference aloud and record a remaining question."
        },
        "10": {
          "zh-HK": "把所選兩圖疊合，核對岸線和標記，完成推論及限制，再匯出圖卡。",
          "en": "Overlay the chosen pair to check the shore and symbols. Explain the claim and limits and export a card."
        },
        "20": {
          "zh-HK": "交換圖卡，請同學依圖幅編號覆核。比較不同年份組合，判斷哪組較能收窄時段。",
          "en": "Swap cards and verify sheet IDs. Compare alternative pairs and decide which gives a narrower interval."
        },
        "probe": {
          "zh-HK": "若中間一年只有工程界線，可否把該年視為完工年份？",
          "en": "Can a works boundary on an intervening sheet date completion?"
        },
        "exit": {
          "zh-HK": "交出有兩個年份、圖上線索及一項限制的圖卡。",
          "en": "Submit a card with two years, supporting clues and one limitation."
        }
      }
    }
  ]
}
const choices = Object.fromEntries(activity.tasks.map(task => [
  task.code, { ...task, start: '#' + task.code },
]))
const facilitation = {
  byCode: Object.fromEntries(activity.tasks.map(t => [t.code,t.code])),
  library: Object.fromEntries(activity.tasks.map(t => [t.code,t.timing])),
}
export const dd365Lessons = {
  main: {
    id:slot.key, day:slot.day ?? '◇', view:'main', slug:slot.slug, type:slot.type,
    subject:activity.subject, team:activity.team, title:activity.title,
    accent:activity.accent, dark:false, limit:activity.limit, facilitation, choices,
    ...choices[slot.preset],
  },
}
export const workWords: Record<string,Pair> = {
  intro:{'zh-HK':'挑戰',en:'Challenge'}, evidence:{'zh-HK':'把觀察加入回應',en:'Add observation to response'},
  draft:{'zh-HK':'尚未儲存',en:'Unsaved work'}, save:{'zh-HK':'儲存作品',en:'Save work'},
  open:{'zh-HK':'開啟作品',en:'Open work'}, undo:{'zh-HK':'復原',en:'Undo'}, redo:{'zh-HK':'重做',en:'Redo'},
  saved:{'zh-HK':'已確認取得作品檔',en:'File confirmed'}, restored:{'zh-HK':'已開啟作品',en:'Work opened'},
  reset:{'zh-HK':'再試一次',en:'Try again'}, help:{'zh-HK':'玩法',en:'How it works'},
  local:{'zh-HK':'作品只留在本頁。離開前請儲存作品檔。',en:'Work stays on this page. Save a file before leaving.'},
  invalid:{'zh-HK':'無法開啟這份作品，原有進度已保留。請選擇本活動的作品檔。',en:'Choose a work file from this activity. Your work has not changed.'},
  clearTask:{'zh-HK':'要重新開始這道題目嗎？你可以按「復原」取回這一步。',en:'Start this task again? Undo will bring this step back.'},
  replace:{'zh-HK':'開啟作品會取代目前未儲存的進度。仍要開啟嗎？',en:'Open this file and replace unsaved work?'},
  changes:{'zh-HK':'選取檔案期間作品有改動，請再選一次。',en:'Your work changed while opening the file. Please choose it again.'},
  fileHint:{'zh-HK':'作品檔可繼續編輯。回應 PDF 只供分享你填寫的答案。',en:'The work file is editable. A response PDF shares the answers you enter.'},
  more:{'zh-HK':'下一題',en:'Next task'}, previous:{'zh-HK':'上一題',en:'Previous task'},
  ...activity.words,
}

export const keepPanel = {
  title: { 'zh-HK': '保留作品', en: 'Keep work' },
  cancel: { 'zh-HK': '取消', en: 'Cancel' },
  restored: { 'zh-HK': '已取回上次保留的作品。', en: 'Restored your work from last time.' },
  scope: { 'zh-HK': "保留探索記錄和花園佈置。匯出的圖片及影片請另存。", en: "Keeps your discoveries and garden layout. Save exported images and films separately." },
}
