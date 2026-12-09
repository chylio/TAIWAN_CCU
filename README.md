# 中正大學互動校園導覽 — 原始檔

這個資料夾是「中正大學互動校園導覽_Q版地圖.html」拆開後的原始檔。
內容和那個單一檔案完全相同，只是分成比較好讀、好改的小檔案。

## 怎麼合併回單一檔案

在這個資料夾裡執行（電腦需要安裝 Python 3，不需要其他套件）：

    python build.py

會產生 `index.html`，就是可以直接點開或分享的成品。

## 資料夾內容

| 位置 | 內容 | 常見的修改 |
|---|---|---|
| `data/spots.js` | 22 個景點：中英文名稱、介紹文字、位置、分類 | 改介紹文字、改名稱 |
| `data/facilities.js` | 只有名稱標籤的設施（球場、停車場、廁所…） | 新增或移除標示 |
| `data/tours.js` | 三條導覽路線的站點順序和說明 | 調整路線、新增路線 |
| `data/ui-text.js` | 按鈕、提示、對話框的中英文 | 改介面用字 |
| `assets/photos/` | 各景點的照片（檔名開頭是景點代號） | 直接換同檔名的照片 |
| `assets/photos.json` | 每個景點用哪幾張照片、順序 | 新增照片時加一行 |
| `assets/campus-map.jpg` | 小地圖用的校園平面圖 | |
| `assets/emblem.png` | 校徽（校門圓環、校徽廣場） | |
| `css/` | 版面與樣式；`04-phone.css` 是手機版 | |
| `js/10-setup.js` | 3D 場景、燈光、畫方塊和屋頂的共用工具 | |
| `js/20-ground-roads.js` | 草地、道路、路口、停車場、湖 | 改道路走向 |
| `js/21-sports-fields.js` | 網球、籃球、排球場、田徑場、棒球場 | |
| `js/buildings/` | 每棟建築一個檔案 | 只改某一棟的造型 |
| `js/30-west-campus.js` | 西側校區的小建物和設施 | |
| `js/40-trees.js` | 樹的位置和不能種樹的範圍 | |
| `js/41-ambient-sky.js` | 校外車輛、天空、雲 | |
| `js/50-walk-navigation.js` | 走路、碰撞、自動找路、小地圖 | |
| `js/51-people-guide-cat.js` | 路人、路燈、鳳梨貓導覽員 | |
| `js/60-camera-controls.js` | 拖曳、縮放、旋轉、觸控手勢 | |
| `js/61-labels.js` | 地圖上的名稱標籤 | |
| `js/70-ui-tours.js` | 介紹卡、找地點、導覽流程、語音介紹 | |
| `js/80-loop.js` | 每一格畫面的更新 | |
| `index.template.html` | 網頁骨架（標題、按鈕、對話框的 HTML） | |
| `manifest.json` | 合併時各檔案的順序 | 新增檔案時要加進來 |

## 注意

- 各個 `.js` 檔會依 `manifest.json` 的順序接在一起，順序不能隨意調換。
- 位置的座標是校園平面圖上的像素（地圖寬 2000）。
- 景點代號：gate 校門、lake 寧靜湖、act 活動中心、hum 文學院、soc 社會科學院、mgmt 管理學院、
  admin 行政大樓、qing 清園、lib 圖書館資訊大樓、aud 大禮堂、common 共同教室、eng 工學院、
  sci 理學院（一）、law 法學院、edu1／edu2 教育學院、gym 體育館、grad 碩博生宿舍、dorm 大學部宿舍、
  guest 致遠樓、fac 教職員宿舍、pav 高師亭。
