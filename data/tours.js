const TOURS=[
 {zh:'校園精華路線',en:'Campus highlights',dz:'第一次來最推薦：從校門經寧靜湖、中央廣場，一路走到體育館。',de:'Best for a first visit: from the gate past the lake and the central plaza to the Gymnasium.',stops:['gate','lake','act','hum','soc','mgmt','admin','qing','lib','aud','common','eng','sci','gym']},
 {zh:'學院巡禮',en:'Colleges tour',dz:'走訪文、社科、管理、工、教育、法、理各學院大樓。',de:'A walk past the college buildings: Humanities, Social Sciences, Management, Engineering, Education, Law and Science.',stops:['hum','soc','mgmt','eng','common','edu2','edu1','law','sci']},
 {zh:'生活與運動',en:'Campus life and sports',dz:'湖邊、致遠樓、宿舍、活動中心，最後到體育館。',de:'The lake, the guest house, the dormitories, the Activity Center and finally the Gymnasium.',stops:['lake','guest','dorm','grad','act','gym']}];
let ROUTE=TOURS[0].stops,tourI=0;
/* walking line of the guided route, in map pixels */
const ROUTE_PATH=[[1280,992],[1280,880],[1280,800],[1245,800],[1280,800],[1280,735],[1250,728],[1280,735],[1312,738],[1280,735],[1280,695],[1380,695],[1425,675],[1395,690],[1395,610],[1352,612],[1290,612],[1258,625],[1280,600],[1262,582],[1200,580],[1265,578],[1340,578],[1418,578],[1340,578],[1345,542],[1466,542],[1500,516],[1516,500],[1500,516],[1482,500],[1482,412],[1440,395],[1215,395],[1195,412],[1215,395],[975,395],[975,485],[1012,498]];
