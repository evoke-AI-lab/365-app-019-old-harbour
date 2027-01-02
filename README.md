# DD365 019　我的香港小花園 · My Little Hong Kong

2027 年 1 月 19 日 · 歷史與地理 · `old-harbour` · Hillman classroom game

## 先試一件收藏

鐘樓旁的路軌通往哪裏？按「播放導賞」，跟隨志遠走進 1916 年的車站照片，放大看看。看完五段導賞或逐段閱讀，再答對五題，第一枚印章便會把鐘樓帶進你的花園。

八位虛構導賞員帶你走訪 48 處香港地標。每站有五張不同的實景或歷史照片，配以粵語旁白和書面繁體中文或英文字幕。按「照片與出處」逐張查證，再回到花園拖動立體模型，找出相同的特徵。可調整速度、靜音、放大、全螢幕播放，或選擇「分段閱讀」。答錯時可重溫相關片段，找出更合適的證據。

| 本機入口 | 學生操作 | 可檢驗的成果 |
| --- | --- | --- |
| [海濱花園](http://localhost:3651/?tour=1#garden) | 聽粵語故事、查證照片，答對五題蓋印。按「換景」選背景，拖動模型、調整轉向和大小，種花、鋪路，選擇天色。 | 一張可匯出的花園明信片 |
| [地標地圖](http://localhost:3651/?tour=1#find) | 選擇地標、放大位置、分辨相鄰的地點，查閱照片與出處。 | 一項有相片或史料支持的觀察 |
| [印章簿](http://localhost:3651/?tour=1#album) | 翻閱八個主題、篩選已蓋印地點，比較兩座建築的故事。 | 能說明各枚印章年份的含義 |
| [舊活動《這裏曾經是海嗎？》](http://localhost:3651/?tour=1#map) | 固定圖釘、移動分界線，比較四幅九龍舊圖。[逐年判讀](http://localhost:3651/?tour=1#story)後在[證據冊](http://localhost:3651/?tour=1#book)寫出限制。 | 含圖證、推論和限制的舊地圖圖卡 |

在任何一頁按「操作教學」，跟隨三步導賞。[教師備課](http://localhost:3651/?prepare=20#garden)提供 5、10 和 20 分鐘教案。亦可試做[學生指定步驟](http://localhost:3651/?ddstep=2#find)。以上連結須啟動本機伺服器。使用靜態試用版時請開啟 `index.html` 或 `en.html`，保留同層的 `work/` 資料夾。錄音、圖像、模型和題目均隨附，只有按外部出處連結才須連線。

「檔案」內的「儲存進度」會下載可重開的 `.dd365` 作品。影片或小測中途也可儲存，重開後可繼續。舊版花園和舊地圖作品都可讀取。找到下載檔後再確認。PNG 供展示和列印，功課 PDF 另從「回答與交功課」下載。請勿輸入個人資料。作品不會自動儲存或提交。

[課堂指引](SUBJECT.md) · [五幕照片與授權](notices/week-three/PHOTOS.md) · [導賞錄音與對照相片](notices/week-three/TOURS.md) · [照片、史料及定位資料](notices/week-three/GARDEN.md) · [舊地圖與使用條款](notices/week-three/DATA.md) · [程式授權](LICENSE)

## Try the first miniature

Where do the tracks beside the Clock Tower lead? Choose **Watch tour** and join Chi Yuen in a 1916 station photograph. Enlarge it to follow the tracks. Watch or read the five scenes and solve all five questions. The first stamp brings the tower into your garden.

Eight fictional guides introduce 48 Hong Kong landmarks. Each tour pairs five distinct photographs with Cantonese narration and English or Traditional Chinese captions. Open **Photo credits** to check each view. Turn the 3D miniature in the garden to compare its features. Pause, change speed, mute, enlarge a photo, use full screen or read at your own pace. If you miss a question, revisit its scene and try again.

- **Garden** lets you arrange, rotate or resize buildings, plant trees, lay paths and choose four backdrops in three kinds of light. Select a stamp and write a short message for the postcard.
- **Map** locates a site on simplified Hong Kong geography. Zoom, explore nearby sites and compare a photograph with its record.
- **Stamps** opens the full collection. Revisit earned ink prints and explain what each date records.
- **Old maps · Was This the Sea?** keeps the original activity. Hold one pin still on four historical maps, compare dates and explain the limits of the evidence.

Each of the six views has a three-step **Walkthrough**. The local links above include a teacher plan and an assigned step. For a static review, open `en.html` with its adjacent `work/` directory. Recordings, models, photographs and questions are included. Only the external source links require a connection.

Use **Files → Save progress** for an editable `.dd365` project. Save in the middle of a tour or quiz, then pick up where you left off. Earlier garden and historical map projects also open here. Check the download before confirming. Export a PNG for display or print. Use **My response** to download a separate classroom PDF. Work stays on the device until you share it. There is no automatic save or submission. Leave out personal data.

[Teaching guide](SUBJECT.md) · [Tour photographs and licences](notices/week-three/PHOTOS.md) · [Audio and alternate photographs](notices/week-three/TOURS.md) · [Photographs, records and location data](notices/week-three/GARDEN.md) · [Historical map terms](notices/week-three/DATA.md) · [Code licence](LICENSE)


## 本機開發 · Local development

使用 Node.js 24 和 pnpm 10.33.0。獨立模式毋須登入。修改教材後可執行 `pnpm lesson` 並重新載入。請使用合成測試資料。下列指令依次安裝、測試及啟動開發伺服器。

Use Node.js 24 and pnpm 10.33.0. Standalone mode needs no sign-in. After editing the lesson run `pnpm lesson` and reload. Use synthetic test data.

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm dev
```

生產建置請選擇一種模式。入口模式的建置和執行須使用相同的 `PORTAL_URL`。下方網址只作測試。粵語導賞錄音已用 ElevenLabs 預先合成，學生使用時毋須連接 AI、外部地圖服務或使用 API 密鑰。

Choose one production mode. A portal build and its runtime need the same `PORTAL_URL`. The sample host below is a placeholder. Cantonese narration was generated in advance with ElevenLabs. The app needs no live AI service, external map requests or API keys.

| 模式 · Mode | 建置 · Build | 執行 · Run | 健康檢查 · Health |
| --- | --- | --- | --- |
| 獨立 · Standalone | `pnpm build` | `pnpm start` | `/api/health` |
| 入口 · Portal | `PORTAL_URL=https://portal.example.invalid pnpm build` | `PORTAL_URL=https://portal.example.invalid pnpm start` | `/old-harbour/api/health` |
| 本機試用 · Static review | `node scripts/preview.mjs /absolute/path/to/a/new/folder` | `index.html` · `en.html` | — |

課堂入口和原始碼位置見 [SUBJECT.md](SUBJECT.md)。`public/work/` 由建置產生。正式提供服務前請核對入口、教材及第三方資料的使用權。

See [SUBJECT.md](SUBJECT.md) for the lesson entry and source map. The build generates `public/work/`. Verify portal configuration and rights to classroom materials and third-party data before distribution.

## 保留作品 · Keep work

在「檔案」可選擇保留作品，預設關閉。保留探索記錄和花園佈置。匯出的圖片及影片請另存。裝置副本只適用於同一瀏覽器。若管理員已為本程式開啟 365 帳戶儲存，使用者可另行確認保留帳戶副本，供同一帳戶跨裝置取回。請勿輸入私人資料。在共用電腦只用作品檔，並保留最新的下載檔案作備份。刪除副本後，已開啟的作品仍在本頁。

In Files, keeping work is off by default. Keeps your discoveries and garden layout. Save exported images and films separately. A device copy stays in this browser. Where a portal administrator has enabled storage for this app, the user can confirm an account copy for use on another device. Use project files on shared computers. Keep personal details out of the work and download a backup. Removing a copy leaves the current page open.
