/* ---------- search: other names people type, and venues ---------- */
// KEYWORDS: extra words that should find a place. Key = a spot id (see spots.js) or a facility's Chinese name (see facilities.js).
const KEYWORDS={
  gate:['大門','校門口','門口','入口','正門','main gate','entrance'],
  admin:['行政','行政大樓','administration'],
  lib:['圖書館','圖資','圖資大樓','借書','library'],
  aud:['禮堂','大禮堂','auditorium'],
  act:['活動中心','學生活動中心','活中','student center'],
  gym:['體育館','游泳池','泳池','健身房','運動','gym','pool'],
  hum:['文院','文學院','humanities'],
  soc:['社科院','社科','社會科學院','social sciences'],
  mgmt:['管院','管理學院','管理學院一館','管一','management'],
  eng:['工院','工學院','工學院一館','工一','engineering'],
  sci:['理院','理學院','理學院一館','理一','science'],
  law:['法學院','法院館','law'],
  edu1:['教院','教育學院','教育學院一館','教一','education'],
  edu2:['教院','教育學院','教育學院二館','教二','education'],
  common:['共教','共同教室','共同教室大樓','共教大樓','classroom'],
  lake:['寧靜湖','湖','流星花園','lake'],
  fount:['噴水池','噴泉','水池','fountain'],
  qing:['清園','garden'],
  free:['自由碑','學術自由','紀念碑','monument'],
  dorm:['宿舍','大學部宿舍','住宿','dorm'],
  grad:['宿舍','研究生宿舍','碩博宿舍','碩博生宿舍','住宿','dorm'],
  guest:['致遠樓','住宿','招待','guest house'],
  fac:['學人宿舍','教職員宿舍','宿舍'],
  pav:['高師亭','涼亭','pavilion'],
  '校名牆':['校名','校名碑','國立中正大學','拍照','name wall'],
  '工學院二館':['工二','工學院二館'],'理學院二館':['理二','理學院二館'],'管理學院二館':['管二','管院二館'],
  '創新大樓':['創新'],'會計與資訊科技學系':['會計系','會資系'],'經濟學系':['經濟系'],'財務金融學系':['財金系'],'企業管理學系':['企管系'],'行銷管理研究所':['行銷所','行管所'],
  '機械工程學系':['機械系'],'化學工程學系':['化工系'],'物理學系':['物理系'],'數學系':['數學'],'化學暨生物化學系':['化學系','化生系'],'生物醫學科學系':['生醫系'],
  '清江進修推廣暨數位學習中心':['清江','清江中心','進修推廣','推廣教育'],'AED（法學院一樓大廳）':['aed','急救','心臟電擊']
};
// VENUES: rooms and halls inside a building. Typing the venue name guides to the building it is in, and the "where" line is shown on arrival.
//   at    = spot id, or a facility's Chinese name
//   where = how to reach it from the entrance (floor, direction)
//   kw    = other words that should find it (optional)
// Example (remove the // to use it):
//   {zh:'國際會議廳',en:'International Conference Hall',at:'mgmt',where:{zh:'從正門進入，上二樓右轉。',en:'Enter by the main door, go up to 2F and turn right.'},kw:['研討會','會議','conference']},
const VENUES=[
];
