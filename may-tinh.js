// Tệp tự tạo bởi build-web.js, đừng sửa tay.
(()=>{const M={"lap-la-so":(module,exports,require)=>{// Lập lá số Tử Vi + Bát tự. Dùng: node lap-la-so.js YYYY-MM-DD HH:MM nam|nu [nămXemTừ] [sốNăm]
// Ngày DƯƠNG lịch, giờ Việt Nam (GMT+7). Quy tắc an sao: Huyền Vi tr.9-18, đối chiếu Chí Phèo tr.31-37, Giảng Minh tr.30.
'use strict';
const CAN=['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'];
const CHI=['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'];
const m12=x=>((x%12)+12)%12, m10=x=>((x%10)+10)%10, C=s=>CHI.indexOf(s), INT=Math.floor;
const TZ=7;
// ---- Lịch (thuật toán Hồ Ngọc Đức) ----
function jdn(d,m,y){const a=INT((14-m)/12);y=y+4800-a;m=m+12*a-3;return d+INT((153*m+2)/5)+365*y+INT(y/4)-INT(y/100)+INT(y/400)-32045}
function newMoon(k){const T=k/1236.85,T2=T*T,T3=T2*T,r=Math.PI/180;
 let J=2415020.75933+29.53058868*k+0.0001178*T2-0.000000155*T3+0.00033*Math.sin((166.56+132.87*T-0.009173*T2)*r);
 const M=359.2242+29.10535608*k-0.0000333*T2-0.00000347*T3,Mp=306.0253+385.81691806*k+0.0107306*T2+0.00001236*T3,F=21.2964+390.67050646*k-0.0016528*T2-0.00000239*T3;
 let c=(0.1734-0.000393*T)*Math.sin(M*r)+0.0021*Math.sin(2*r*M)-0.4068*Math.sin(Mp*r)+0.0161*Math.sin(r*2*Mp)-0.0004*Math.sin(r*3*Mp)+0.0104*Math.sin(r*2*F)-0.0051*Math.sin(r*(M+Mp))-0.0074*Math.sin(r*(M-Mp))+0.0004*Math.sin(r*(2*F+M))-0.0004*Math.sin(r*(2*F-M))-0.0006*Math.sin(r*(2*F+Mp))+0.001*Math.sin(r*(2*F-Mp))+0.0005*Math.sin(r*(2*Mp+M));
 const dt=T<-11?0.001+0.000839*T+0.0002261*T2-0.00000845*T3-0.000000081*T*T3:-0.000278+0.000265*T+0.000262*T2;return J+c-dt}
const nmDay=k=>INT(newMoon(k)+0.5+TZ/24);
function sunDeg(jd){const T=(jd-2451545)/36525,r=Math.PI/180,M=357.5291+35999.0503*T-0.0001559*T*T-0.00000048*T*T*T,L0=280.46645+36000.76983*T+0.0003032*T*T;
 const DL=(1.9146-0.004817*T-0.000014*T*T)*Math.sin(r*M)+(0.019993-0.000101*T)*Math.sin(2*r*M)+0.00029*Math.sin(3*r*M);
 const om=125.04-1934.136*T;let L=L0+DL-0.00569-0.00478*Math.sin(om*r);return ((L%360)+360)%360}
const sunSector=dayNo=>INT(sunDeg(dayNo-0.5-TZ/24)/30);
function month11(y){const off=jdn(31,12,y)-2415021,k=INT(off/29.530588853);let n=nmDay(k);if(sunSector(n)>=9)n=nmDay(k-1);return n}
function leapOff(a11){const k=INT((a11-2415021.076998695)/29.530588853+0.5);let last,i=1,a=sunSector(nmDay(k+i));do{last=a;i++;a=sunSector(nmDay(k+i))}while(a!==last&&i<14);return i-1}
function lunar(d,m,y){const n=jdn(d,m,y),k=INT((n-2415021.076998695)/29.530588853);let ms=nmDay(k+1);if(ms>n)ms=nmDay(k);
 let a11=month11(y),b11=a11,ly;if(a11>=ms){ly=y;a11=month11(y-1)}else{ly=y+1;b11=month11(y+1)}
 const day=n-ms+1,diff=INT((ms-a11)/29);let leap=false,mo=diff+11;if(b11-a11>365){const lo=leapOff(a11);if(diff>=lo){mo=diff+10;if(diff===lo)leap=true}}
 if(mo>12)mo-=12;if(mo>=11&&diff<4)ly-=1;return{day,month:mo,year:ly,leap}}
// ---- Bảng ----
const NAPAM=['Hải Trung Kim','Lư Trung Hỏa','Đại Lâm Mộc','Lộ Bàng Thổ','Kiếm Phong Kim','Sơn Đầu Hỏa','Giản Hạ Thủy','Thành Đầu Thổ','Bạch Lạp Kim','Dương Liễu Mộc','Tuyền Trung Thủy','Ốc Thượng Thổ','Tích Lịch Hỏa','Tùng Bách Mộc','Trường Lưu Thủy','Sa Trung Kim','Sơn Hạ Hỏa','Bình Địa Mộc','Bích Thượng Thổ','Kim Bạch Kim','Phú Đăng Hỏa','Thiên Hà Thủy','Đại Trạch Thổ','Thoa Xuyến Kim','Tang Đố Mộc','Đại Khê Thủy','Sa Trung Thổ','Thiên Thượng Hỏa','Thạch Lựu Mộc','Đại Hải Thủy'];
const napAm=(c,h)=>{for(let i=0;i<60;i++)if(i%10===c&&i%12===h)return NAPAM[i>>1]};
const TUHOA=[['Liêm Trinh','Phá Quân','Vũ Khúc','Thái Dương'],['Thiên Cơ','Thiên Lương','Tử Vi','Thái Âm'],['Thiên Đồng','Thiên Cơ','Văn Xương','Liêm Trinh'],['Thái Âm','Thiên Đồng','Thiên Cơ','Cự Môn'],['Tham Lang','Thái Âm','Hữu Bật','Thiên Cơ'],['Vũ Khúc','Tham Lang','Thiên Lương','Văn Khúc'],['Thái Dương','Vũ Khúc','Thiên Đồng','Thái Âm'],['Cự Môn','Thái Dương','Văn Khúc','Văn Xương'],['Thiên Lương','Tử Vi','Tả Phù','Vũ Khúc'],['Phá Quân','Cự Môn','Thái Âm','Tham Lang']];
const HOA=['Lộc','Quyền','Khoa','Kỵ'];
// M=miếu V=vượng Đ=đắc B=bình H=hãm; theo Huyền Vi tr.26-29 (Vũ Khúc vượng Dần Thân Tý Ngọ lấy theo Khảo Luận tr.88). Thứ tự Tý..Hợi
const MH={'Tử Vi':'ĐĐMBVMMĐMBVĐ','Thiên Phủ':'MBMBVĐMĐMBVĐ','Thái Dương':'HĐVVVMMĐĐHHH','Thất Sát':'MĐMĐHVMĐMĐHV','Thiên Tướng':'VĐMHVĐVĐMHVĐ','Thiên Đồng':'VHMĐHĐHHMHHĐ','Thiên Cơ':'ĐHHMMVVVĐMMH','Thiên Lương':'VĐVVMHMĐVHMH','Liêm Trinh':'VĐMHVHVĐMHVH','Vũ Khúc':'VMVĐMHVMVĐMH','Thái Âm':'MĐHHHHHĐĐVVM','Cự Môn':'VHVMHHVHĐMHĐ','Phá Quân':'MVHHĐHMVHHĐH','Tham Lang':'HMĐHVHHMĐHVH'};
const TH_HANH=['Thủy','Kim','Hỏa','Mộc']; // tam hợp theo chi%4: Thân Tý Thìn=0, Tỵ Dậu Sửu=1, Dần Ngọ Tuất=2, Hợi Mão Mùi=3
const CHI_HANH=['Thủy','Thổ','Mộc','Mộc','Thổ','Hỏa','Hỏa','Thổ','Kim','Kim','Thổ','Thủy'],CAN_HANH=['Mộc','Mộc','Hỏa','Hỏa','Thổ','Thổ','Kim','Kim','Thủy','Thủy'];
const SINH={Mộc:'Hỏa',Hỏa:'Thổ',Thổ:'Kim',Kim:'Thủy',Thủy:'Mộc'},KHAC={Mộc:'Thổ',Thổ:'Thủy',Thủy:'Hỏa',Hỏa:'Kim',Kim:'Mộc'};
const CUNG=['Mệnh','Phụ Mẫu','Phúc Đức','Điền Trạch','Quan Lộc','Nô Bộc','Thiên Di','Tật Ách','Tài Bạch','Tử Tức','Phu Thê','Huynh Đệ'];
function lap({y,m,d,hh,mm,nam}){
 const L=lunar(d,m,y);let lm=L.month;const notes=[];
 if(L.leap)notes.push('Sinh THÁNG NHUẬN: công cụ tính như tháng '+lm+' thường; có phái lấy sau ngày 15 sang tháng sau, cần cân nhắc.');
 if(hh===23)notes.push('Sinh 23h-24h: công cụ giữ ngày hiện tại, giờ Tý; có phái tính sang ngày hôm sau, nên lập cả hai.');
 if((hh%2===1&&mm<=15)||(hh%2===0&&mm>=45))notes.push('Giờ sinh sát ranh giới hai giờ: nên lập cả lá liền kề để so.');
 const h=m12(INT((hh+1)/2)),yc=m10(L.year+6),yh=m12(L.year+8),duong=yc%2===0,thuan=(duong===nam),dir=thuan?1:-1;
 const menh=m12(2+(lm-1)-h),than=m12(2+(lm-1)+h);
 const canCung=p=>m10((yc%5)*2+2+m12(p-2));           // ngũ hổ độn
 const cucHanh=napAm(canCung(menh),menh).split(' ').pop(),cuc={Thủy:2,Mộc:3,Kim:4,Thổ:5,Hỏa:6}[cucHanh];
 const cung=CHI.map((c,i)=>({chi:c,can:CAN[canCung(i)],ten:CUNG[m12(i-menh)],than:i===than,chinh:[],phu:[]}));
 const pos={},put=(s,p,main)=>{p=m12(p);pos[s]=p;cung[p][main?'chinh':'phu'].push(s)};
 // chính tinh
 let q=Math.ceil(L.day/cuc),du=q*cuc-L.day,tv=m12(2+q-1+(du%2===0?du:-du));
 [['Tử Vi',0],['Thiên Cơ',-1],['Thái Dương',-3],['Vũ Khúc',-4],['Thiên Đồng',-5],['Liêm Trinh',-8]].forEach(([s,o])=>put(s,tv+o,1));
 const tp=m12(4-tv);[['Thiên Phủ',0],['Thái Âm',1],['Tham Lang',2],['Cự Môn',3],['Thiên Tướng',4],['Thiên Lương',5],['Thất Sát',6],['Phá Quân',10]].forEach(([s,o])=>put(s,tp+o,1));
 // vòng Lộc Tồn, Thái Tuế, Trường Sinh
 const lt=[2,3,5,6,5,6,8,9,11,0][yc];put('Lộc Tồn',lt);put('Kình Dương',lt+1);put('Đà La',lt-1);put('Quốc Ấn',lt+8);put('Đường Phù',lt-7);
 ['Bác Sĩ','Lực Sĩ','Thanh Long','Tiểu Hao','Tướng Quân','Tấu Thư','Phi Liêm','Hỷ Thần','Bệnh Phù','Đại Hao','Phục Binh','Quan Phủ'].forEach((s,i)=>put(s,lt+dir*i));
 ['Thái Tuế','Thiếu Dương','Tang Môn','Thiếu Âm','Quan Phù','Tử Phù','Tuế Phá','Long Đức','Bạch Hổ','Phúc Đức (sao)','Điếu Khách','Trực Phù'].forEach((s,i)=>put(s,yh+i));put('Thiên Không',yh+1);
 const ts={2:8,5:8,3:11,4:5,6:2}[cuc];['Trường Sinh','Mộc Dục','Quan Đới','Lâm Quan','Đế Vượng','Suy','Bệnh','Tử','Mộ','Tuyệt','Thai','Dưỡng'].forEach((s,i)=>put(s,ts+dir*i));
 // theo giờ
 put('Địa Kiếp',11+h);put('Địa Không',11-h);put('Văn Xương',10-h);put('Văn Khúc',4+h);put('Thai Phụ',pos['Văn Khúc']+2);put('Phong Cáo',pos['Văn Khúc']-2);
 // theo tháng
 put('Tả Phù',4+lm-1);put('Hữu Bật',10-lm+1);put('Thiên Hình',9+lm-1);put('Thiên Riêu',1+lm-1);put('Thiên Y',1+lm-1);put('Thiên Giải',8+lm-1);put('Địa Giải',7+lm-1);put('Đẩu Quân',yh-(lm-1)+h);
 // theo ngày
 put('Tam Thai',pos['Tả Phù']+L.day-1);put('Bát Tọa',pos['Hữu Bật']-L.day+1);put('Ân Quang',pos['Văn Xương']+L.day-2);put('Thiên Quý',pos['Văn Khúc']-L.day+2);
 // theo chi năm
 put('Long Trì',4+yh);put('Phượng Các',10-yh);put('Giải Thần',10-yh);put('Thiên Khốc',6-yh);put('Thiên Hư',6+yh);put('Thiên Đức',9+yh);put('Nguyệt Đức',5+yh);put('Hồng Loan',3-yh);put('Thiên Hỉ',9-yh);put('Thiên Tài',menh+yh);put('Thiên Thọ',than+yh);
 const g=yh%4;put('Đào Hoa',[9,6,3,0][g]);put('Thiên Mã',[2,11,8,5][g]);put('Kiếp Sát',[5,2,11,8][g]);put('Hoa Cái',[4,1,10,7][g]);put('Phá Toái',[5,1,9][yh%3]);
 const cq=INT(m12(yh+1)/3);put('Cô Thần',[2,5,8,11][cq]);put('Quả Tú',[10,1,4,7][cq]);
 const hoa0=[2,3,1,9][g],linh0=g===2?3:10;put('Hỏa Tinh',hoa0+dir*h);put('Linh Tinh',linh0-dir*h);
 // theo can năm
 put('Thiên Khôi',[1,0,11,11,1,0,6,6,3,3][yc]);put('Thiên Việt',[7,8,9,9,7,8,2,2,5,5][yc]);put('Thiên Quan',[7,4,5,2,3,9,11,9,10,6][yc]);put('Thiên Phúc',[9,8,0,11,3,2,6,5,6,5][yc]);put('Lưu Hà',[9,10,7,4,5,6,8,3,11,2][yc]);put('Thiên Trù',[5,6,0,5,6,8,2,6,9,10][yc]);put('Văn Tinh',[5,6,8,9,8,9,11,0,2,3][yc]);
 const giap=m12(yh-yc),tuan=[m12(giap-2),m12(giap-1)],triet=[[8,9],[6,7],[4,5],[2,3],[0,1]][yc%5];
 tuan.forEach(p=>cung[p].phu.push('TUẦN'));triet.forEach(p=>cung[p].phu.push('TRIỆT'));
 const hoa={};TUHOA[yc].forEach((s,i)=>hoa[s]=HOA[i]);
 cung.forEach((c,i)=>{c.chinhGhi=c.chinh.map(s=>s+' ('+MH[s][i]+')'+(hoa[s]?' HÓA '+hoa[s].toUpperCase():''));c.phuGhi=c.phu.map(s=>s+(hoa[s]?' HÓA '+hoa[s].toUpperCase():''));const k=m12(thuan?i-menh:menh-i);c.dv=cuc+10*k});
 // Bát tự
 const n=jdn(d,m,y),jdBirth=n-0.5+(hh+mm/60-TZ)/24,lon=sunDeg(jdBirth),mi=INT(((lon+45)%360)/30); // 0=Dần
 const by=(m<=2&&lon<315&&lon>200)?y-1:y,byc=m10(by+6),byh=m12(by+8),bm=m10((byc%5)*2+2+mi),dc=m10(n+9),dh=m12(n+1),hc=m10((dc%5)*2+h);
 const f=t=>{const tgt=t;let a=jdBirth-33,b=jdBirth+33;return[a,b]};
 const start=(315+mi*30)%360,past=((lon-start)+360)%360; const root=(target,x0)=>{let x=x0;for(let i=0;i<30;i++){let e=((target-sunDeg(x)+540)%360)-180;x+=e/0.9856}return x};
 const j0=root(start,jdBirth-past),j1=root((start+30)%360,jdBirth+30-past),kv=(thuan?j1-jdBirth:jdBirth-j0)/3;
 const bdv=[];for(let i=1;i<=8;i++)bdv.push({can:m10(bm+dir*i),chi:m12(2+mi+dir*i),tu:Math.round((y+(m-1)/12+kv+10*(i-1))*10)/10});
 return{L,h,yc,yh,duong,nam,thuan,menh,than,cuc,cucHanh,cung,pos,tuan,triet,notes,mang:napAm(yc,yh),bt:[[byc,byh],[bm,m12(2+mi)],[dc,dh],[hc,h]],kv,bdv,canCung}}
function qh(a,b){return a===b?'đồng hành':SINH[b]===a?'được sinh nhập':KHAC[a]===b?'khắc xuất':SINH[a]===b?'sinh xuất':'bị khắc nhập'}
function daiVan(r,i){const tuoi=TH_HANH[r.yh%4],van=TH_HANH[i%4],mang=r.mang.split(' ').pop();const t=qh(tuoi,van),dl=qh(mang,CHI_HANH[i]);
 const TT={'đồng hành':'TỐT NHẤT (vận Thái Tuế)','khắc xuất':'tốt nhì, thắng bằng phấn đấu','sinh xuất':'xấu nhẹ, nhọc mà chậm','được sinh nhập':'xấu vừa, được rồi mất','bị khắc nhập':'xấu nặng, nhiều cản trở'},DL={'được sinh nhập':'tốt nhất','đồng hành':'tốt nhì','khắc xuất':'tốt ba','sinh xuất':'xấu','bị khắc nhập':'xấu'};
 return{thienThoi:t+': '+TT[t],diaLoi:dl+': '+DL[dl]}}
function diemNam(yc,nc){const a=CAN_HANH[yc],b=CAN_HANH[nc],cung=yc%2===nc%2,q=qh(a,b);return q==='đồng hành'?6:q==='được sinh nhập'?(cung?9:8):q==='khắc xuất'?8:q==='sinh xuất'?5:(cung?3:4)}
function namXem(r,Y){const nc=m10(Y+6),nh=m12(Y+8),k=m12(nh-r.yh),s=[10,7,4,1][r.yh%4],age=Y-r.L.year+1;
 const tvT=m12(s+(r.nam?k:-k)),tvAD=m12(s+(r.thuan?k:-k));const i=r.cung.findIndex(c=>age>=c.dv&&age<c.dv+10);
 const at=x=>x in r.pos?r.cung[r.pos[x]].ten:'?';const tt=(r.yh%4===3)?[5,6,7]:(r.yh%4===2)?[8,9,10]:(r.yh%4===1)?[11,0,1]:[2,3,4];
 return{Y,ten:CAN[nc]+' '+CHI[nh],age,diem:diemNam(r.yc,nc),tamTai:tt.includes(nh),namTuoi:nh===r.yh,xung:m12(nh-r.yh)===6,dv:i<0?'chưa vào vận':r.cung[i].ten+' ('+CHI[i]+')',tieuVanNamNu:r.cung[tvT].ten+' ('+CHI[tvT]+')',tieuVanAmDuong:r.cung[tvAD].ten+' ('+CHI[tvAD]+')',luuThaiTue:r.cung[nh].ten,hoa:TUHOA[nc].map((x,j)=>x+' '+HOA[j]+'→'+at(x)).join('; ')}}
function inRa(r,from,cnt){const o=[],G=x=>CAN[x[0]]+' '+CHI[x[1]];
 o.push(`Âm lịch: ngày ${r.L.day} tháng ${r.L.month}${r.L.leap?' (nhuận)':''} năm ${CAN[r.yc]} ${CHI[r.yh]} (${r.L.year}), giờ ${CHI[r.h]}. ${r.duong?'Dương':'Âm'} ${r.nam?'nam':'nữ'}, đại vận đi ${r.thuan?'thuận':'nghịch'}`);
 o.push(`Bản mệnh: ${r.mang}. Cục: ${r.cucHanh} ${r.cuc} cục. Mệnh so với Cục: ${qh(r.mang.split(' ').pop(),r.cucHanh)}`);
 o.push(`Mệnh ở ${CHI[r.menh]}, Thân ở ${CHI[r.than]} (cung ${r.cung[r.than].ten}). Tuần: ${r.tuan.map(x=>CHI[x]).join('-')}. Triệt: ${r.triet.map(x=>CHI[x]).join('-')}`);
 o.push(`Bát tự (năm/tháng/ngày/giờ): ${r.bt.map(G).join(' / ')}. Khởi vận khoảng ${r.kv.toFixed(1)} tuổi`);o.push('Vận Tử Bình: '+r.bdv.map(v=>CAN[v.can]+' '+CHI[v.chi]+' từ ~'+v.tu.toFixed(1)).join('; '));
 r.notes.forEach(n=>o.push('LƯU Ý: '+n));o.push('','| Cung | Can chi | Đại vận | Chính tinh (M miếu V vượng Đ đắc B bình H hãm) | Phụ tinh |','|---|---|---|---|---|');
 for(let j=0;j<12;j++){const i=m12(r.menh+j),c=r.cung[i];o.push(`| ${c.ten}${c.than?' + THÂN':''} | ${c.can} ${c.chi} | ${c.dv}-${c.dv+9} | ${c.chinhGhi.join(', ')||'VÔ CHÍNH DIỆU'} | ${c.phuGhi.join(', ')} |`)}
 o.push('','Phi hóa của 12 cung (theo can cung):');for(let j=0;j<12;j++){const i=m12(r.menh+j),c=r.cung[i];o.push(`- ${c.ten} (${c.can}): `+TUHOA[r.canCung(i)].map((x,k)=>HOA[k]+' '+x+'→'+r.cung[r.pos[x]].ten).join('; '))}
 o.push('','Đại vận theo Giảng Minh tr.60, 123-130 (thiên thời 60%, nhân tố = sao 30%, địa lợi 10%):');
 for(let k=0;k<8;k++){const i=m12(r.menh+(r.thuan?k:-k)),c=r.cung[i],v=daiVan(r,i),a=r.L.year+c.dv-1;o.push(`- ${c.dv}-${c.dv+9} tuổi ta (${a}-${a+9}), ${c.ten} tại ${c.chi}: thiên thời ${v.thienThoi}; địa lợi ${v.diaLoi}; chính tinh ${c.chinhGhi.join(', ')||'VÔ CHÍNH DIỆU'}`)}
 if(from){o.push('','| Năm | Tuổi ta | Điểm Giảng Minh | Đại vận | Tiểu vận nam thuận/nữ nghịch | Tiểu vận theo âm dương | Lưu Thái Tuế ở | Lưu tứ hóa | Ghi chú |','|---|---|---|---|---|---|---|---|---|');
  for(let Y=from;Y<from+cnt;Y++){const v=namXem(r,Y);o.push(`| ${Y} ${v.ten} | ${v.age} | ${v.diem} | ${v.dv} | ${v.tieuVanNamNu} | ${v.tieuVanAmDuong} | ${v.luuThaiTue} | ${v.hoa} | ${[v.tamTai&&'tam tai',v.namTuoi&&'năm tuổi',v.xung&&'xung Thái Tuế'].filter(Boolean).join(', ')} |`)}}
 return o.join('\n')}
module.exports={lap,lunar,namXem,daiVan,diemNam,inRa,CAN,CHI,sunDeg,jdn,qh,TUHOA,HOA,MH,CUNG,CHI_HANH,CAN_HANH,TH_HANH,SINH,KHAC};
if(require.main===module){const[a,b,s,f,c]=process.argv.slice(2);const M=/^(\d{4})-(\d\d?)-(\d\d?)$/.exec(a||''),T=/^(\d\d?):(\d\d)$/.exec(b||''),sx=(s||'').toLowerCase().normalize('NFC');
 if(!M||!T||!['nam','nu','nữ'].includes(sx)){console.error('Dùng: node lap-la-so.js YYYY-MM-DD HH:MM nam|nu [nămXemTừ] [sốNăm]');process.exit(1)}
 const p={y:+M[1],m:+M[2],d:+M[3],hh:+T[1],mm:+T[2],nam:sx==='nam'},dt=new Date(Date.UTC(p.y,p.m-1,p.d));
 if(dt.getUTCMonth()!==p.m-1||p.hh>23||p.mm>59){console.error('Ngày hoặc giờ không hợp lệ');process.exit(1)}
 console.log(inRa(lap(p),f?+f:0,c?+c:10))}

},
"noi-dung":(module,exports,require)=>{// Lời luận theo sao và cung. Tính sao, miếu hãm, điều kiện tốt xấu theo Kiến thức/02-sao-va-cach-cuc.md.
// Câu cho từng cung là phần diễn giải của app từ tính sao, không phải trích nguyên văn sách.
'use strict';
// Thứ tự: Mệnh, Phụ Mẫu, Phúc Đức, Điền Trạch, Quan Lộc, Nô Bộc, Thiên Di, Tật Ách, Tài Bạch, Tử Tức, Phu Thê, Huynh Đệ
const SAO={
'Tử Vi':{hanh:'Thổ',tag:['Có uy','Tự trọng','Thích dẫn dắt'],sang:'Sao đủ sáng nên giữ được vai trò làm chủ và cứu giải.',ham:'Sao yếu thế nên cần người phò tá, dễ có danh mà thiếu lực.',cung:[
'Tự trọng cao, muốn làm chủ và chịu trách nhiệm; hợp vai trò dẫn dắt.','Cha mẹ hoặc cấp trên có uy, kỳ vọng nhiều ở bạn.','Gốc phúc vững, gặp khó thường có đường gỡ; tinh thần cần được tôn trọng.','Thích nhà cửa đàng hoàng, vị trí đẹp; có khả năng đứng tên tài sản.','Hợp quản lý, điều hành hoặc tự đứng đầu một mảng.','Bạn bè, cộng sự có người giỏi và có vị thế, nhưng cũng khó sai khiến.','Ra ngoài được nể, dễ gặp người có địa vị.','Có sức chống đỡ, gặp chuyện thường có người giúp; để ý tiêu hóa.','Kiếm tiền nhờ vị trí và uy tín, tiêu cũng rộng tay.','Con cái có cá tính mạnh, muốn tự quyết.','Bạn đời có chủ kiến, cần được tôn trọng; hợp người chín chắn.','Anh chị em có người nổi trội, có thể nhờ cậy.']},
'Thiên Phủ':{hanh:'Thổ',tag:['Điềm đạm','Giữ gìn','Bao dung'],sang:'Kho đầy: tích lũy tốt, ổn định.',ham:'Kho vơi: cần kỷ luật giữ của.',cung:[
'Điềm đạm, cẩn trọng, biết giữ và biết chăm lo; ngại mạo hiểm.','Cha mẹ hiền hòa, có nền nếp, hay che chở.','Phúc dày kiểu bền bỉ, tâm trạng ổn định khi có tích lũy.','Rất hợp tích lũy nhà đất, giữ được lâu dài.','Hợp quản trị, tài chính, hành chính, nơi ổn định.','Bạn bè tử tế, cộng sự biết giữ việc.','Ra ngoài gặp môi trường an toàn, được tin cậy.','Thể trạng khá; để ý ăn uống và cân nặng.','Giỏi quản lý và để dành, tiền vào đều hơn là vào mạnh.','Con cái ngoan, biết lo toan.','Bạn đời đảm đang, thực tế, coi trọng ổn định.','Anh chị em hòa thuận, có thể hỗ trợ vật chất.']},
'Thiên Cơ':{hanh:'Mộc',tag:['Nhanh trí','Hay nghĩ','Linh hoạt'],sang:'Mưu trí sáng, tính toán đúng hướng.',ham:'Nghĩ nhiều, đổi ý nhiều, dễ lao tâm.',cung:[
'Nhanh trí, giỏi phân tích và lập kế hoạch; hay suy nghĩ và dễ đổi hướng.','Cha mẹ khéo léo, lo toan; quan hệ gần xa theo từng giai đoạn.','Đầu óc ít nghỉ, cần tập buông việc để ngủ ngon.','Hay chuyển chỗ ở hoặc sửa sang; nhà đất qua tay vài lần.','Hợp tham mưu, kỹ thuật, phân tích, công nghệ, kế hoạch.','Bạn bè thông minh, thay đổi theo môi trường.','Đi lại nhiều, càng di chuyển càng mở ý tưởng.','Theo sách ứng với thần kinh, gan; để ý căng thẳng và giấc ngủ.','Kiếm tiền bằng chất xám, thu nhập có thể từ nhiều nguồn.','Con cái lanh lợi, tò mò, cần được định hướng.','Bạn đời nhanh nhẹn, hay lo; cần nói chuyện nhiều để hiểu nhau.','Anh chị em khéo, mỗi người một hướng.']},
'Thái Dương':{hanh:'Hỏa',tag:['Thẳng thắn','Rộng lượng','Trọng danh'],sang:'Mặt trời sáng: danh đi trước, giúp được nhiều người.',ham:'Mặt trời lặn: bỏ công nhiều mà ít được ghi nhận.',cung:[
'Thẳng thắn, rộng lượng, trọng danh dự; thích việc có ích cho nhiều người.','Vai trò của cha hoặc cấp trên nam rất rõ trong đời bạn.','Phúc đến khi sống cởi mở và cho đi; tránh ôm việc của người khác.','Nhà nên thoáng, nhiều sáng; tài sản thường gắn với danh vị.','Hợp giáo dục, truyền thông, công vụ, việc cần đứng trước đám đông.','Hay giúp bạn bè, đôi khi giúp nhiều hơn nhận.','Ra ngoài dễ nổi bật, được biết đến.','Theo sách ứng với mắt, tim mạch, huyết áp; nên khám định kỳ.','Tiền đến theo danh tiếng; tiêu cho thể diện khá nhiều.','Con cái sôi nổi, trọng danh dự.','Bạn đời thẳng tính, có chí; cần tránh hơn thua.','Anh chị em hào phóng, có người làm chỗ dựa.']},
'Vũ Khúc':{hanh:'Kim',tag:['Quyết đoán','Thực tế','Cứng rắn'],sang:'Tài tinh sáng: làm ra tiền bằng thực lực.',ham:'Cứng mà cô: dễ va chạm vì tiền và lời nói thẳng.',cung:[
'Quyết đoán, thực tế, nói là làm; bề ngoài cứng, ít bộc lộ tình cảm.','Cha mẹ nghiêm, thương bằng việc làm hơn lời nói.','Khó thả lỏng, cần học cách nghỉ và chia sẻ.','Tạo được tài sản bằng sức mình, thường rõ hơn khi lớn tuổi.','Hợp tài chính, kỹ thuật, kinh doanh, quản trị vận hành.','Quan hệ rõ ràng, sòng phẳng; ít bạn nhưng chắc.','Ra ngoài làm ăn được, cần mềm mỏng hơn.','Theo sách ứng với phổi, hô hấp, xương; để ý chấn thương.','Đúng chỗ của tài tinh: kiếm tiền chủ động, tính toán chặt.','Con cái độc lập, ít than thở.','Hôn nhân thiên về trách nhiệm; nên cưới khi đã chín chắn.','Anh chị em độc lập, ít dựa vào nhau.']},
'Thiên Đồng':{hanh:'Thủy',tag:['Hiền hòa','Dễ gần','Thích thoải mái'],sang:'Phúc tinh sáng: dễ gặp may, hồi phục nhanh.',ham:'Thiếu bền, dễ đổi ý hoặc buông giữa chừng.',cung:[
'Hiền, dễ gần, thích thoải mái; cần thêm sự kiên trì.','Cha mẹ hiền, chiều con.','Biết hưởng, tâm hồn trẻ; hợp cuộc sống nhẹ nhàng.','Nhà cửa có thể bắt đầu từ ít rồi tăng dần.','Hợp dịch vụ, giáo dục, chăm sóc, sáng tạo, môi trường thân thiện.','Bạn bè vui vẻ, dễ kết thân, cũng dễ tan.','Ra ngoài được quý mến, thích đi đây đi đó.','Theo sách ứng với thận, tiết niệu, tiêu hóa; nên giữ nếp sinh hoạt.','Tiền đến nhẹ nhàng nhưng dễ tiêu theo cảm xúc.','Con cái dễ thương, tình cảm.','Bạn đời hiền, tình cảm; cần cùng nhau giữ mục tiêu dài hạn.','Anh chị em hòa thuận, ít tranh chấp.']},
'Liêm Trinh':{hanh:'Hỏa',tag:['Có nguyên tắc','Mạnh mẽ','Cuốn hút'],sang:'Kỷ luật thành sức mạnh, làm việc lớn được.',ham:'Dễ căng thẳng, dính tranh cãi hoặc giấy tờ rắc rối.',cung:[
'Có nguyên tắc, cạnh tranh, cuốn hút; khi giận thì khó nhường.','Cha mẹ nghiêm khắc hoặc khác quan điểm với bạn.','Nội tâm nhiều đấu tranh, cần lối xả lành mạnh.','Nhà đất cần soát kỹ pháp lý.','Hợp pháp lý, kỷ luật, kỹ thuật, quân đội, công an, quản lý.','Chọn bạn kỹ, tránh hợp tác thiếu giấy tờ.','Ra ngoài cạnh tranh mạnh, nên giữ hòa khí.','Theo sách ứng với máu huyết, viêm nhiễm; để ý nóng giận.','Kiếm tiền qua cạnh tranh; tránh đường tắt.','Con cái cá tính, cần kỷ luật đi cùng lắng nghe.','Tình cảm mãnh liệt, dễ ghen; cần tin nhau và rõ ràng.','Anh chị em có lúc va chạm, nên rạch ròi tiền bạc.']},
'Thái Âm':{hanh:'Thủy',tag:['Tinh tế','Kín đáo','Giàu cảm xúc'],sang:'Trăng sáng: tích lũy tốt, tinh tế, được lòng người.',ham:'Trăng mờ: hay lo nghĩ, tiền khó tụ.',cung:[
'Tinh tế, kín đáo, giàu cảm xúc; chăm chút chi tiết.','Vai trò của mẹ rất rõ, ảnh hưởng cách bạn cảm nhận.','Đời sống nội tâm phong phú; cần không gian yên tĩnh.','Đúng chỗ của điền tinh: có duyên với nhà đất.','Hợp tài chính, thiết kế, nghiên cứu, giáo dục, bất động sản.','Bạn bè tế nhị, có nhiều bạn nữ giúp đỡ.','Ra ngoài mềm mỏng, có quý nhân nữ.','Theo sách ứng với nội tiết, mắt, giấc ngủ; nên ngủ đủ.','Tích tiểu thành đại, hợp thu nhập đều và tài sản lâu dài.','Con cái tình cảm, tinh tế.','Bạn đời dịu dàng, tinh ý; nên nói ra thay vì để đoán.','Anh chị em tình cảm, chị em gái thân hơn.']},
'Tham Lang':{hanh:'Thủy',tag:['Đa tài','Giao tiếp giỏi','Nhiều ham muốn'],sang:'Tham vọng thành động lực; phát chậm mà lớn.',ham:'Ham nhiều thứ, dễ phân tán hoặc sa đà.',cung:[
'Đa tài, giao tiếp giỏi, nhiều mong muốn; cần chọn trọng tâm.','Quan hệ với cha mẹ phóng khoáng, ít khuôn phép.','Thích trải nghiệm, khó ngồi yên; cần điểm dừng.','Nhà đất đến muộn hoặc qua mua bán, sửa đổi.','Hợp kinh doanh, bán hàng, giải trí, đối ngoại.','Quen biết rộng, cần lọc bạn thật.','Ra ngoài có duyên, nhiều cơ hội giao thương.','Theo sách ứng với gan, thận; hạn chế rượu bia, thức khuya.','Có tiền bất ngờ, cũng có khoản chi bất ngờ.','Con cái năng động, nhiều sở thích.','Tình cảm phong phú; bền khi hai bên cùng trưởng thành.','Anh chị em mỗi người một ý, vui nhưng ít đồng lòng.']},
'Cự Môn':{hanh:'Thủy',tag:['Lý luận tốt','Hay chất vấn','Kỹ tính'],sang:'Lời nói thành nghề, lập luận thuyết phục.',ham:'Dễ gặp thị phi, hiểu lầm vì lời nói.',cung:[
'Lý luận tốt, hay chất vấn, nhìn ra lỗi; cần chọn lời khi nói.','Với cha mẹ dễ bất đồng qua lời nói.','Hay nghi ngờ, tự vấn; nên có người tin cậy để trò chuyện.','Nhà đất cần rõ giấy tờ, tránh tranh chấp.','Hợp giảng dạy, luật, tư vấn, bán hàng, truyền thông.','Dễ có chuyện qua lại với bạn bè, nên nói thẳng và có văn bản.','Ra ngoài nhờ tài nói mà được việc, cũng vì nói mà vướng.','Theo sách ứng với dạ dày, miệng họng; ăn uống điều độ.','Kiếm tiền bằng lời nói và chuyên môn, có cạnh tranh.','Con cái hay hỏi, lý lẽ, cần kiên nhẫn giải thích.','Vợ chồng dễ cãi vặt; quy ước cách tranh luận sẽ đỡ nhiều.','Anh chị em hay tranh luận, nên tránh chuyện tiền không rõ.']},
'Thiên Tướng':{hanh:'Thủy',tag:['Trung hậu','Chỉn chu','Trọng công bằng'],sang:'Được giao ấn: đáng tin, có người cất nhắc.',ham:'Có lòng mà thiếu thế, dễ bị cuốn theo người khác.',cung:[
'Trung hậu, chỉn chu, thích công bằng; làm phò tá rất tốt.','Cha mẹ đàng hoàng, hay giúp người.','Sống có nghĩa, được phúc nhờ giúp đỡ người khác.','Nhà cửa ngăn nắp, tài sản ổn định.','Hợp hành chính, nhân sự, trợ lý cấp cao, dịch vụ chuyên nghiệp.','Cộng sự trung thành, đáng tin.','Ra ngoài được tin cậy, có người đỡ đầu.','Theo sách ứng với da, tiết niệu; để ý dị ứng.','Tiền ổn định, đến từ công việc đều đặn.','Con cái lễ phép, biết điều.','Bạn đời chu đáo, giữ thể diện cho nhau.','Anh chị em hòa nhã, giúp nhau được.']},
'Thiên Lương':{hanh:'Mộc',tag:['Che chở','Chính trực','Thích khuyên bảo'],sang:'Âm đức sáng: gặp khó có người giúp, được nể trọng.',ham:'Hay lo chuyện người, dễ phiêu dạt hoặc cô đơn.',cung:[
'Chính trực, thích che chở và khuyên bảo; già dặn trước tuổi.','Được cha mẹ hoặc người lớn che chở.','Có phúc ấm, dễ gặp quý nhân lúc khó.','Có duyên với nhà đất thừa hưởng hoặc nhà cũ.','Hợp y tế, giáo dục, luật, tư vấn, công tác xã hội.','Bạn bè lớn tuổi, đáng học hỏi.','Ra ngoài được người lớn tuổi nâng đỡ.','Sao giải ách: ốm đau thường gặp thầy gặp thuốc; vẫn cần khám.','Không nặng về tiền, tiền đến từ chuyên môn và uy tín.','Con cái hiểu chuyện, có trách nhiệm.','Bạn đời chín chắn, có thể chênh tuổi; hay khuyên bảo.','Có anh chị lớn làm chỗ dựa.']},
'Thất Sát':{hanh:'Kim',tag:['Dũng cảm','Độc lập','Quyết liệt'],sang:'Dũng có uy: dám làm và làm tới nơi.',ham:'Nóng vội, va chạm, dễ tổn thất vì liều.',cung:[
'Độc lập, quyết liệt, chịu áp lực tốt; đời nhiều bước ngoặt.','Sớm tự lập, ít dựa vào cha mẹ.','Khó yên, thích thử thách; cần tập thư giãn.','Nhà đất biến động, mua bán dứt khoát.','Hợp việc áp lực cao, kỹ thuật, quân đội, công an, khởi nghiệp.','Bạn bè mạnh mẽ, có lúc cạnh tranh nhau.','Ra ngoài mới bung sức, nhưng nhiều va chạm.','Theo sách ứng với hô hấp, thương tích; cẩn thận khi đi lại, vận động.','Tiền vào mạnh ra mạnh, nên có quỹ dự phòng.','Con cái bướng, tự lập sớm.','Tình cảm quyết liệt; nên tìm hiểu lâu trước khi cưới.','Anh chị em ít gần, mỗi người tự lo.']},
'Phá Quân':{hanh:'Thủy',tag:['Dám đổi mới','Mạnh bạo','Khó đoán'],sang:'Phá cũ dựng mới thành công.',ham:'Hao tốn, dở dang, thay đổi quá nhiều.',cung:[
'Dám bỏ cũ làm mới, không thích khuôn khổ; đời nhiều lần làm lại.','Sớm xa nhà hoặc khác lối nghĩ với cha mẹ.','Tâm trạng lên xuống, cần nền nếp để cân bằng.','Nhà cửa hay thay đổi, sửa chữa tốn kém.','Hợp cải tổ, sáng tạo, xây dựng, kinh doanh, công nghệ.','Bạn bè đến rồi đi, cộng sự hay thay đổi.','Ra ngoài nhiều biến động, cơ hội đến từ cái mới.','Theo sách ứng với thận, thương tích; tránh làm quá sức.','Tiền hao trước rồi mới tụ; tránh đầu tư dàn trải.','Con cái hiếu động, thích tự làm theo ý mình.','Hôn nhân cần đổi mới liên tục; nên cưới muộn, tránh vội.','Anh chị em xa cách hoặc khác chí hướng.']}
};
// [điểm, nhóm, lời] ; nhóm: tot | xau | khac. Điểm có thể đổi theo vị trí, xem luan.js
const PHU={
'Tả Phù':[5,'tot','có người giúp việc'],'Hữu Bật':[5,'tot','có người đỡ phía sau'],'Văn Xương':[5,'tot','học hành, chữ nghĩa, bằng cấp'],'Văn Khúc':[5,'tot','tài ăn nói, nghệ thuật'],
'Thiên Khôi':[5,'tot','quý nhân, học vị'],'Thiên Việt':[5,'tot','quý nhân ngầm giúp'],'Lộc Tồn':[6,'tot','của để dành, nhưng hơi khép mình'],'Thiên Mã':[4,'tot','năng động, dịch chuyển'],
'Đào Hoa':[2,'tot','duyên dáng, dễ mến'],'Hồng Loan':[3,'tot','duyên cưới hỏi'],'Thiên Hỉ':[3,'tot','tin vui'],'Hỷ Thần':[1,'tot','niềm vui nhỏ'],'Long Trì':[2,'tot','thanh lịch, gặp may'],'Phượng Các':[2,'tot','thanh lịch, gặp may'],'Giải Thần':[2,'tot','hóa giải rắc rối'],
'Ân Quang':[2,'tot','được giúp đỡ'],'Thiên Quý':[2,'tot','được quý mến'],'Tam Thai':[2,'tot','thêm vị thế'],'Bát Tọa':[2,'tot','thêm vị thế'],'Thiên Quan':[2,'tot','quý nhân cứu giải'],'Thiên Phúc':[2,'tot','quý nhân cứu giải'],
'Thiên Đức':[2,'tot','nhân hậu, giảm tai'],'Nguyệt Đức':[2,'tot','nhân hậu, giảm tai'],'Long Đức':[2,'tot','ôn hòa, giảm tai'],'Phúc Đức (sao)':[2,'tot','ôn hòa, giảm tai'],'Quốc Ấn':[2,'tot','chức vị, con dấu'],'Tấu Thư':[1,'tot','văn thư, lời hay'],'Thanh Long':[1,'tot','may mắn, tin vui'],'Thiên Giải':[1,'tot','giải nạn'],'Địa Giải':[1,'tot','giải nạn'],'Phong Cáo':[1,'tot','bằng khen'],'Thai Phụ':[1,'tot','bằng khen'],
'Kình Dương':[-8,'xau','va chạm, nóng'],'Đà La':[-8,'xau','trì trệ, vướng mắc'],'Hỏa Tinh':[-7,'xau','nóng vội, chuyện bất ngờ'],'Linh Tinh':[-7,'xau','lo ngầm, mất ngủ'],'Địa Không':[-8,'xau','hao tán, đứt đoạn'],'Địa Kiếp':[-8,'xau','hao tán, đứt đoạn'],
'Thiên Không':[-5,'xau','được rồi dễ mất'],'Thiên Hình':[-4,'xau','kỷ luật, hình thương'],'Thiên Riêu':[-3,'xau','đa cảm, mơ hồ'],'Cô Thần':[-3,'xau','lẻ loi'],'Quả Tú':[-3,'xau','lẻ loi'],'Tang Môn':[-4,'xau','buồn lo'],'Bạch Hổ':[-4,'xau','lo lắng, va chạm'],'Thiên Khốc':[-2,'xau','buồn'],'Thiên Hư':[-2,'xau','buồn'],'Đại Hao':[-3,'xau','hao tốn'],'Tiểu Hao':[-3,'xau','hao tốn'],'Kiếp Sát':[-2,'xau','gấp gáp, sự cố'],'Phá Toái':[-2,'xau','dễ dở dang'],'Bệnh Phù':[-2,'xau','mệt mỏi'],'Tuế Phá':[-1,'xau','chống đối'],'Quan Phù':[-1,'xau','lý lẽ, giấy tờ'],'Quan Phủ':[-1,'xau','lý lẽ, giấy tờ'],'Phục Binh':[-1,'xau','chuyện ngầm'],'Điếu Khách':[-1,'xau','lo xa'],'Lưu Hà':[-1,'xau','cẩn thận sông nước']};
const HOA_Y={Lộc:[8,'thuận lợi, có lộc'],Quyền:[7,'chủ động, có quyền quyết định'],Khoa:[7,'êm đẹp, có danh và người giúp'],Kỵ:[-10,'bận tâm, vướng mắc nhiều nhất']};
const CUNG_TT={ // tên ngắn, chủ đề, lời khuyên khi mạnh, khi yếu
'Mệnh':['Bản thân','tính cách và khí chất','Tự tin nhận việc lớn hơn khả năng hiện tại một chút.','Đi chậm mà chắc, chọn môi trường tốt vì bạn chịu ảnh hưởng xung quanh nhiều.'],
'Phụ Mẫu':['Cha mẹ','cha mẹ, cấp trên và giấy tờ','Hỏi ý kiến người lớn và cấp trên, họ giúp được thật.','Nói chuyện nhẹ nhàng với cha mẹ, cấp trên; soát kỹ giấy tờ.'],
'Phúc Đức':['Phúc, tinh thần','gốc may mắn và đời sống tinh thần','Giữ nếp sống tốt, đây là vốn quý của bạn.','Ưu tiên giấc ngủ, nghỉ ngơi và người thân; đừng ôm lo một mình.'],
'Điền Trạch':['Nhà đất','nhà đất và khả năng giữ của','Tích lũy bằng tài sản lâu dài là hợp.','Kiểm tra pháp lý kỹ, không vay quá sức để mua.'],
'Quan Lộc':['Công danh','nghề nghiệp và học hành','Chủ động nhận vai trò, đây là lúc năng lực được thấy.','Xây chuyên môn sâu, hạn chế đổi hướng liên tục.'],
'Nô Bộc':['Bạn bè','bạn bè, cộng sự và cấp dưới','Hợp tác với người khác sẽ lợi hơn làm một mình.','Hợp tác phải có văn bản, cẩn thận khi cho vay và bảo lãnh.'],
'Thiên Di':['Ra ngoài','việc ra ngoài và vị thế xã hội','Nên đi, gặp gỡ, mở rộng quan hệ.','Chuẩn bị kỹ trước khi đi xa hoặc đổi môi trường.'],
'Tật Ách':['Sức khỏe','sức khỏe và tai ách','Duy trì nếp sống hiện tại và khám định kỳ.','Khám định kỳ, ngủ đủ, cẩn thận khi đi lại. Có triệu chứng thì gặp bác sĩ.'],
'Tài Bạch':['Tiền bạc','cách kiếm và tiêu tiền','Có thể tăng thu nhập, nhớ trích một phần để dành.','Lập quỹ dự phòng, tránh đầu cơ và vay lớn.'],
'Tử Tức':['Con cái','con cái','Dành thời gian cho con, quan hệ dễ gắn bó.','Kiên nhẫn lắng nghe con. Lá số không thay cho tư vấn y khoa về sinh nở.'],
'Phu Thê':['Tình duyên','hôn nhân và tình cảm','Trân trọng và nói ra, đây là chỗ dựa của bạn.','Tìm hiểu lâu trước khi quyết định, giữ thói quen trò chuyện.'],
'Huynh Đệ':['Anh em','anh chị em và bạn thân','Có thể nhờ cậy, làm chung với anh chị em.','Rạch ròi tiền bạc để giữ tình cảm.']};
const TO_HOP=[
[['Thiên Cơ','Thiên Lương'],[4,10],'Cơ Lương ở Thìn Tuất: tài đức, phân tích giỏi, hợp cố vấn, thầy, luật, y; hay nghĩ nhiều làm ít.','Tinh Thành T1 tr.198; Khảo Luận tr.80'],
[['Vũ Khúc','Tham Lang'],[1,7],'Vũ Tham ở Sửu Mùi: trước khó sau khá, thường rõ sau 30 tuổi.','Toàn Thư tr.49; Khảo Luận tr.55; Chí Phèo tr.77'],
[['Thái Dương','Cự Môn'],[2],'Cự Nhật ở Dần: lời nói và danh cùng sáng, đẹp hơn khi cặp này ở cung Thân.','Khảo Luận tr.59'],
[['Thái Dương','Cự Môn'],[8],'Cự Nhật ở Thân: khởi đầu siêng, dễ đuối về sau.','Tinh Thành T1 tr.212'],
[['Thiên Đồng','Thái Âm'],[6],'Đồng Âm ở Ngọ đều hãm: hợp kỹ nghệ, buôn bán, thành muộn.','Tử vi ứng dụng tr.193'],
[['Tử Vi','Thất Sát'],[5,11],'Tử Sát: thế "vua vi hành", hợp thầy, nghiên cứu, kinh doanh, công nghệ.','Chí Phèo tr.24-25']];
const NGHE=[
['Giáo dục, đào tạo',['Thiên Lương','Tả Phù','Hữu Bật','Văn Xương','Văn Khúc','Thái Tuế']],
['Luật, pháp lý, tranh biện',['Thái Tuế','Kình Dương','Văn Xương','Văn Khúc','Cự Môn','Bạch Hổ','Quan Phù']],
['Y tế, chăm sóc',['Thiên Đồng','Thiên Lương','Thiên Cơ','Thiên Y','Thiên Quan','Thiên Phúc','Ân Quang','Thiên Quý']],
['Kinh doanh, tài chính',['Vũ Khúc','Tham Lang','Thất Sát','Cự Môn','Lộc Tồn','HÓA LỘC']],
['Kỹ thuật, công nghệ',['Tham Lang','Vũ Khúc','Thất Sát','Kình Dương','Thiên Cơ','Thiên Hình','Linh Tinh','Hỏa Tinh']],
['Văn nghệ, sáng tạo',['Thiên Cơ','Thái Âm','Thiên Đồng','Văn Xương','Văn Khúc','Tấu Thư','Đào Hoa','Hồng Loan','Thiên Hỉ']],
['Quân đội, công an, kỷ luật',['Thất Sát','Phá Quân','Liêm Trinh','Tham Lang','Thiên Hình','Quốc Ấn']]];
module.exports={SAO,PHU,HOA_Y,CUNG_TT,TO_HOP,NGHE};

},
"luan":(module,exports,require)=>{// Bộ máy luận: lá số -> dữ liệu dashboard. Quy tắc theo Kiến thức/01..05.
// ĐIỂM CUNG là quy ước của app để so các cung trong cùng một lá số; sách không cho điểm cung.
// Điểm từng năm (3-9) và trọng số đại vận 60/30/10 thì lấy từ Giảng Minh.
'use strict';
const T=require('./lap-la-so.js'),{SAO,PHU,HOA_Y,CUNG_TT,TO_HOP,NGHE}=require('./noi-dung.js');
const {CAN,CHI,TUHOA,HOA,MH,CUNG,qh}=T,m12=x=>((x%12)+12)%12,kep=(x,a,b)=>Math.max(a,Math.min(b,x)),tron=x=>Math.round(x);
const MH_TEN={M:'miếu',V:'vượng',Đ:'đắc',B:'bình',H:'hãm'},MH_D={M:22,V:17,Đ:10,B:0,H:-14};
const SAT=['Kình Dương','Đà La','Hỏa Tinh','Linh Tinh','Địa Không','Địa Kiếp'];
const muc=d=>d>=66?'Rất thuận':d>=56?'Thuận':d>=45?'Trung bình':d>=34?'Cần chú ý':'Nhiều thử thách';
const noi=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' và '+a[a.length-1];

function phanTich(r){
 const menhVCD=!r.cung[r.menh].chinh.length,tuMo=i=>i%3===1,co=(i,s)=>r.pos[s]===i;
 const hoaCua={};TUHOA[r.yc].forEach((s,i)=>hoaCua[s]=HOA[i]);
 const tt=i=>({tuan:r.tuan.includes(i),triet:r.triet.includes(i)});
 function diemPhu(s,i){
  let [d]=PHU[s];const nt=tt(i).tuan||tt(i).triet,ham=r.cung[i].chinh.length&&r.cung[i].chinh.every(x=>MH[x][i]==='H');
  if(s==='Tả Phù'||s==='Hữu Bật')d=ham?2:tuMo(i)?7:5;
  if(s==='Văn Xương'||s==='Văn Khúc')d=hoaCua[s]==='Kỵ'?0:[5,9,1].includes(i)?7:[6,10].includes(i)?1:5;
  if((s==='Thiên Khôi'||s==='Thiên Việt')&&nt)d=2;
  if(s==='Lộc Tồn'&&(co(i,'Địa Không')||co(i,'Địa Kiếp')||nt))d=2;
  if(s==='Thiên Mã'&&(nt||co(i,'Đà La')||co(i,'Thiên Hình')))d=-2;
  if(s==='Kình Dương'||s==='Đà La')d=tuMo(i)?(tuMo(r.yh)?4:-3):-8;
  if(s==='Hỏa Tinh'||s==='Linh Tinh')d=co(i,'Tham Lang')?5:(i>=2&&i<=6)?-3:-8;
  if(s==='Địa Không'||s==='Địa Kiếp')d=(i===5||i===11)?-2:-8;
  if((s==='Hồng Loan'||s==='Đào Hoa')&&(co(i,'Địa Không')||co(i,'Địa Kiếp')))d=-2;
  return d}
 const rieng=r.cung.map((c,i)=>{ // các phần đóng góp của riêng một cung
  const ps=[],nt=tt(i),them=(ly,d)=>{if(Math.round(d))ps.push({ly,d:Math.round(d)})};
  let ch=0;
  if(c.chinh.length){ch=c.chinh.reduce((t,s)=>t+MH_D[MH[s][i]],0)/c.chinh.length;them('Chính tinh '+c.chinh.map(s=>s+' '+MH_TEN[MH[s][i]]).join(', '),ch)}
  else{const x=m12(i+6),v=r.cung[x].chinh;ch=v.reduce((t,s)=>t+MH_D[MH[s][x]],0)/v.length*.5-4;them('Không có chính tinh, mượn nửa lực '+v.join(', '),ch)}
  if(nt.tuan||nt.triet){const ten=[nt.tuan&&'Tuần',nt.triet&&'Triệt'].filter(Boolean).join(', ');them(ten+(ch>2?' làm giảm sao sáng':' đỡ bớt sao yếu'),ch>2?-8:6)}
  Object.entries(hoaCua).forEach(([s,h])=>{if(co(i,s))them('Hóa '+h+' ('+s+')',h==='Kỵ'&&tuMo(i)?-6:HOA_Y[h][0])});
  let t=0,x=0;const tot=[],xau=[];
  c.phu.forEach(s=>{if(!PHU[s])return;const d=diemPhu(s,i),o={ten:s,d,y:PHU[s][2]};if(PHU[s][1]==='xau'&&d>0)o.y='đắc địa: dám làm, bứt phá';if(s==='Thiên Mã'&&d<0)o.y='ngựa bị chặn, đi lại trắc trở';if((s==='Hồng Loan'||s==='Đào Hoa')&&d<0)o.y='duyên dễ lỡ';if(d>0){t+=d;tot.push(o)}else if(d<0){x+=d;xau.push(o)}});
  // nhiều phụ tinh nhỏ không được lấn át chính tinh
  them('Phụ tinh tốt',Math.min(t,24));them('Phụ tinh xấu',Math.max(x,-24));
  tot.sort((a,b)=>b.d-a.d);xau.sort((a,b)=>a.d-b.d);
  return{ps,tong:ps.reduce((a,b)=>a+b.d,0),tot,xau}});
 const diem=rieng.map((g,i)=>{const th=(rieng[m12(i+4)].tong+rieng[m12(i+8)].tong)/2,xc=rieng[m12(i+6)].tong;
  const ps=g.ps.map(p=>({ly:p.ly,d:p.d*.65})).concat([{ly:'Hai cung tam hợp',d:th*.2},{ly:'Cung đối diện',d:xc*.15}]).map(p=>({...p,d:tron(p.d)})).filter(p=>p.d);
  return{diem:kep(tron(50+g.tong*.65+th*.2+xc*.15),5,95),ps}});
 return{menhVCD,hoaCua,tt,rieng,diem}}

function luanCung(r,P,i){
 const c=r.cung[i],k=CUNG.indexOf(c.ten),[,chuDe,khManh,khYeu]=CUNG_TT[c.ten],g=P.rieng[i],d=P.diem[i].diem,x=m12(i+6),nt=P.tt(i),y=[];
 const lay=(ss,o,muon)=>ss.forEach(s=>{const b=MH[s][o];y.push({de:s+' ('+MH_TEN[b]+(muon?', từ cung đối':'')+')',loi:SAO[s].cung[k]+' '+('MVĐ'.includes(b)?SAO[s].sang:b==='H'?SAO[s].ham:'Sao ở mức trung bình, tốt xấu tùy sao đi cùng.')})});
 if(c.chinh.length)lay(c.chinh,i);else{y.push({de:'Vô chính diệu',loi:'Cung không có chính tinh nên dễ chịu ảnh hưởng hoàn cảnh; xem sao ở cung đối diện ('+r.cung[x].ten+') với lực nhẹ hơn.'});lay(r.cung[x].chinh,x,true)}
 TO_HOP.forEach(([ss,o,loi,ng])=>{if(o.includes(i)&&ss.every(s=>c.chinh.includes(s)))y.push({de:'Tổ hợp sao',loi,nguon:ng})});
 Object.entries(P.hoaCua).forEach(([s,h])=>{if(r.pos[s]===i)y.push({de:'Hóa '+h+' ở '+s,loi:'Về '+chuDe+': '+HOA_Y[h][1]+'.'})});
 if(g.tot.length)y.push({de:'Sao trợ lực',loi:g.tot.slice(0,4).map(o=>o.ten+' ('+o.y+')').join('; ')+'.'});
 if(g.xau.length)y.push({de:'Sao gây khó',loi:g.xau.slice(0,4).map(o=>o.ten+' ('+o.y+')').join('; ')+'.'});
 if(nt.triet)y.push({de:'Có Triệt',loi:'Sao sáng bị giảm, sao xấu cũng đỡ. Ảnh hưởng mạnh trước 30 tuổi rồi yếu dần.',nguon:'Huyền Vi tr.119'});
 if(nt.tuan)y.push({de:'Có Tuần',loi:'Mọi thứ đến chậm hơn, tốt xấu đều nhẹ đi. Ảnh hưởng cả đời.',nguon:'Huyền Vi tr.119'});
 const nguon=(P.rieng[m12(i+4)].tong+P.rieng[m12(i+8)].tong)/2,dv=P.rieng[x].tong;
 y.push({de:'Xung quanh',loi:'Tam hợp ('+r.cung[m12(i+4)].ten+', '+r.cung[m12(i+8)].ten+') '+(nguon>8?'hỗ trợ tốt':nguon<-8?'gây sức ép':'ảnh hưởng vừa phải')+'; cung đối diện ('+r.cung[x].ten+') '+(dv>8?'đem lại thuận lợi.':dv<-8?'gây va chạm.':'không quá mạnh.')});
 const phi=TUHOA[r.canCung(i)].map((s,j)=>{const den=r.cung[r.pos[s]].ten;return{hoa:HOA[j],sao:s,den,tuHoa:r.pos[s]===i}});
 return{i,chi:c.chi,can:c.can,ten:c.ten,ngan:CUNG_TT[c.ten][0],than:c.than,dv:[c.dv,c.dv+9],
  chinh:c.chinh.map(s=>({ten:s,mh:MH[s][i],mhTen:MH_TEN[MH[s][i]],hoa:P.hoaCua[s]||null,hanh:SAO[s].hanh})),
  phu:c.phu.filter(s=>s!=='TUẦN'&&s!=='TRIỆT').map(s=>({ten:s,hoa:P.hoaCua[s]||null,loai:g.tot.some(o=>o.ten===s)?'tot':g.xau.some(o=>o.ten===s)?'xau':'khac'})),
  ...nt,diem:d,muc:muc(d),viSao:P.diem[i].ps,luan:y,khuyen:d>=50?khManh:khYeu,tamHop:[m12(i+4),m12(i+8)],xung:x,phi}}

function cachCuc(r,P){
 const M=r.menh,p=r.pos,o=[],tp=[M,m12(M+4),m12(M+8),m12(M+6)],tai=(...s)=>s.every(x=>p[x]===M),trong=s=>tp.includes(p[s]);
 const H={};Object.entries(P.hoaCua).forEach(([s,h])=>H[h]=p[s]);const nt=i=>P.tt(i).tuan||P.tt(i).triet;
 const hay=(dk,ten,giai,cung=M)=>{if(dk){const v=SAT.filter(s=>p[s]===cung),g=[...v,...(nt(cung)?['Tuần/Triệt']:[])];o.push({ten,loai:'hay',giai,giam:g.length?'Bị giảm lực vì gặp '+noi(g)+'.':null,nguon:'Huyền Vi tr.110-112'})}};
 const do_=(dk,ten,giai)=>{if(dk)o.push({ten,loai:'dở',giai,giam:null,nguon:'Huyền Vi tr.112-113'})};
 hay(tai('Tử Vi')&&M===6,'Tử Vi cư Ngọ','Đế tinh ở chỗ sáng nhất, có tố chất lãnh đạo.');
 hay(tai('Tử Vi','Thiên Phủ'),'Tử Phủ đồng cung','Vừa có uy vừa biết giữ, đời khá vững.');
 hay(trong('Thiên Phủ')&&trong('Thiên Tướng')&&p['Thiên Phủ']!==M&&p['Thiên Tướng']!==M,'Phủ Tướng triều viên','Hai sao ổn định cùng chầu về Mệnh, dễ được tin dùng.');
 hay(tai('Tử Vi')&&trong('Tả Phù')&&trong('Hữu Bật'),'Quân thần khánh hội','Có tài dẫn dắt và có người phò tá.');
 hay(tai('Thái Dương')&&M===6,'Nhật cư Ngọ','Mặt trời giữa trưa, danh rõ.');
 hay(tai('Thái Dương','Thiên Lương')&&M===3,'Nhật Lương ở Mão','Mặt trời mọc, chính trực và có tiếng.');
 hay(tai('Thái Âm')&&M===11,'Nguyệt ở Hợi','Trăng sáng giữa đêm, tinh tế và có của.');
 hay(tai('Thiên Đồng','Thái Âm')&&M===0,'Đồng Nguyệt ở Tý','Hiền hòa, thanh nhã, có phúc.');
 hay((M===1||M===7)&&p['Thái Dương']===p['Thái Âm']&&p['Thái Dương']===m12(M+6),'Nhật Nguyệt chiếu Sửu Mùi','Âm dương cùng soi về Mệnh.');
 hay(tai('Cự Môn')&&(M===0||M===6)&&(tp.includes(H['Khoa'])||tp.includes(H['Lộc'])),'Thạch trung ẩn ngọc','Ngọc trong đá: tài ẩn, càng mài giũa càng sáng.');
 hay(tai('Cự Môn','Thiên Cơ'),'Cự Cơ Mão Dậu','Trí và lời cùng mạnh.');
 hay(p['Thiên Cơ']===p['Thiên Lương']&&(p['Thiên Cơ']===M||p['Thiên Cơ']===m12(M+6)),'Cơ Lương '+(p['Thiên Cơ']===M?'thủ Mệnh':'chiếu Mệnh'),'Giỏi phân tích, hợp cố vấn, thầy, luật, y.',p['Thiên Cơ']);
 hay(tai('Thất Sát')&&(M===2||M===8),'Thất Sát triều đẩu','Dũng có uy, làm được việc lớn.');
 hay(p['Tham Lang']%3===1&&p['Tham Lang']===p['Hỏa Tinh']&&trong('Tham Lang'),'Tham Hỏa ở tứ mộ','Có thời phát rất nhanh.',p['Tham Lang']);
 hay(trong('Lộc Tồn')&&tp.includes(H['Lộc']),'Song Lộc','Lộc Tồn và Hóa Lộc cùng hội về Mệnh, thuận tiền bạc.');
 hay(trong('Thiên Mã')&&(p['Thiên Mã']===p['Lộc Tồn']||p['Thiên Mã']===H['Lộc'])&&!nt(p['Thiên Mã']),'Lộc Mã','Càng đi càng có lộc.',p['Thiên Mã']);
 hay(['Lộc','Quyền','Khoa'].every(h=>tp.includes(H[h])),'Tam hóa hội Mệnh','Lộc, Quyền, Khoa cùng về, nhiều cơ hội tốt.');
 hay([p['Thiên Khôi'],p['Thiên Việt']].includes(M)&&[p['Thiên Khôi'],p['Thiên Việt']].includes(m12(M+6)),'Khôi Việt tọa hướng','Quý nhân trước mặt và bên cạnh.');
 do_(p['Văn Xương']===H['Kỵ']||p['Văn Khúc']===H['Kỵ'],'Xương Khúc gặp Kỵ','Giấy tờ, thi cử dễ trục trặc, nên soát kỹ.');
 do_(tai('Liêm Trinh','Tham Lang'),'Liêm Tham ở Tỵ Hợi','Hai sao đều yếu, cần giữ kỷ luật.');
 do_(tai('Kình Dương')&&M%3===0&&SAT.some(s=>s!=='Kình Dương'&&p[s]===M),'Kình Dương gặp sát tinh','Dễ nóng và va chạm.');
 const giap=(a,b)=>(p[a]===m12(M-1)&&p[b]===m12(M+1))||(p[b]===m12(M-1)&&p[a]===m12(M+1));
 [['Kình Dương','Đà La','Kình Đà'],['Hỏa Tinh','Linh Tinh','Hỏa Linh'],['Địa Không','Địa Kiếp','Không Kiếp']].forEach(([a,b,t])=>do_(giap(a,b),'Mệnh giáp '+t,'Hai bên bị ép, phải tự lực nhiều.'));
 do_(['Địa Không','Địa Kiếp'].some(s=>['Đào Hoa','Hồng Loan'].some(t=>p[s]===p[t])),'Không Kiếp gặp Đào Hồng','Tình duyên dễ lỡ dở, không nên vội.');
 do_([p['Lộc Tồn'],H['Lộc']].some(i=>p['Địa Không']===i||p['Địa Kiếp']===i||nt(i)),'Lộc bị phá','Có tiền nhưng khó giữ, cần kỷ luật chi tiêu.');
 do_(nt(p['Thiên Mã']),'Mã gặp Tuần Triệt','Đi lại, đổi chỗ hay bị chậm.');
 return o}

const DTT={'đồng hành':95,'khắc xuất':78,'sinh xuất':45,'được sinh nhập':35,'bị khắc nhập':18},DDL={'được sinh nhập':90,'đồng hành':78,'khắc xuất':65,'sinh xuất':35,'bị khắc nhập':22};
const GTT={'đồng hành':'Cùng hành với tuổi: thời thế thuận nhất đời.','khắc xuất':'Tuổi khắc vận: thắng nhờ phấn đấu.','sinh xuất':'Tuổi sinh vận: nhọc sức, kết quả chậm.','được sinh nhập':'Vận sinh tuổi: dễ được nhưng cũng dễ mất.','bị khắc nhập':'Vận khắc tuổi: nhiều cản trở, thắng nhờ bền bỉ.'};
const GDL={'được sinh nhập':'Cung sinh cho Mạng: được đỡ.','đồng hành':'Cung cùng hành với Mạng: hợp.','khắc xuất':'Mạng khắc cung: làm chủ được.','sinh xuất':'Mạng sinh cung: hao sức.','bị khắc nhập':'Cung khắc Mạng: bị ép.'};
function daiVan(r,P,nay){
 return Array.from({length:9},(_,k)=>{const i=m12(r.menh+(r.thuan?k:-k)),c=r.cung[i],v=T.daiVan(r,i),tt=v.thienThoi.split(':')[0],dl=v.diaLoi.split(':')[0];
  const own=P.rieng[i].tong,th=(P.rieng[m12(i+4)].tong+P.rieng[m12(i+8)].tong)/2,xc=P.rieng[m12(i+6)].tong,A=['Thủy','Kim','Hỏa','Mộc'],q=qh(A[i%4],A[m12(i+6)%4]);
  const lay=q==='khắc xuất',vcd=P.menhVCD&&!c.chinh.length&&!P.tt(i).tuan&&!P.tt(i).triet&&k>0;
  const nt=kep(tron(50+own*.65+th*.2+(lay?Math.max(xc,0):Math.min(xc,0))*.25-(vcd?12:0)),5,95),diem=tron(DTT[tt]*.6+nt*.3+DDL[dl]*.1);
  const tu=c.dv,den=c.dv+9,a=r.L.year+tu-1,ghi=[lay?'Lấy được sao tốt của cung đối diện ('+r.cung[m12(i+6)].ten+'), tránh được phần xấu.':'Chịu phần xấu của cung đối diện ('+r.cung[m12(i+6)].ten+').'];
  if(vcd)ghi.push('Mệnh và vận đều vô chính diệu: nên đi chậm, tránh liều (Huyền Vi tr.118).');
  const loi=diem>=66?'Thời kỳ nên mở rộng, làm việc lớn.':diem>=50?'Thời kỳ khá, tiến đều nếu có kế hoạch.':diem>=38?'Thời kỳ lẫn lộn: có cơ hội nhưng phải bền bỉ, đừng dồn hết vốn.':'Thời kỳ nhiều cản trở: ưu tiên giữ nền, học thêm, chia nhỏ rủi ro.';
  return{k,i,ten:c.ten,ngan:CUNG_TT[c.ten][0],chi:c.chi,tu,den,namTu:a,namDen:a+9,nay:nay>=tu&&nay<=den,diem,muc:muc(diem),sao:c.chinh.map(s=>s+' ('+MH_TEN[MH[s][i]]+')').join(', ')||'Vô chính diệu',
   yeuTo:[{ten:'Thiên thời',tl:60,diem:DTT[tt],giai:GTT[tt]},{ten:'Sao trong vận',tl:30,diem:nt,giai:ghi.join(' ')},{ten:'Địa lợi',tl:10,diem:DDL[dl],giai:GDL[dl]}],loi,viec:'Chuyện về '+CUNG_TT[c.ten][1]+' nổi lên rõ trong mười năm này.'}})}

function namLuan(r,dv,tu,so){return Array.from({length:so},(_,j)=>{const Y=tu+j,v=T.namXem(r,Y),d=dv.find(x=>v.age>=x.tu&&v.age<=x.den);
 const chi=s=>CUNG_TT[s.replace(/ \(.*/,'')][1],hoa=v.hoa.split('; ').map(s=>{const m=/^(.+) (Lộc|Quyền|Khoa|Kỵ)→(.+)$/.exec(s);return{sao:m[1],hoa:m[2],cung:m[3]}}),f=h=>hoa.find(x=>x.hoa===h);
 const hd=[v.tamTai&&'Tam tai',v.namTuoi&&'Năm tuổi',v.xung&&'Xung Thái Tuế'].filter(Boolean),tot=v.diem>=8,xau=v.diem<=4,nen=d?d.diem:50;
 let kl=tot&&nen>=50?'Năm thuận trong nền vận khá: nên chủ động.':tot?'Năm thuận nhưng nằm trong đại vận khó: tiến vừa phải, đừng kỳ vọng quá.':xau&&nen>=50?'Năm cản trở nhưng nền vận đỡ: chậm lại là qua.':xau?'Năm cần giữ gìn: tránh vay lớn, tranh cãi, quyết định vội.':v.diem===6?'Năm bình ổn: làm đều tay.':'Năm nhọc sức: việc được nhưng chậm.';
 return{nam:Y,ten:v.ten,tuoi:v.age,diem:v.diem,han:hd,dv:d?d.ngan+' ('+d.tu+'-'+d.den+' tuổi)':'Chưa vào vận',tieuVan:v.tieuVanNamNu,tieuVan2:v.tieuVanAmDuong,ketLuan:kl,hoa,
  thuan:['Lộc','Quyền','Khoa'].map(h=>({hoa:h,cung:f(h).cung,loi:({Lộc:'Có lộc về ',Quyền:'Nên chủ động về ',Khoa:'Êm đẹp, có người giúp về '})[h]+chi(f(h).cung)+'.'})),can:{cung:f('Kỵ').cung,loi:'Cẩn thận về '+chi(f('Kỵ').cung)+'.'}}})}

function batTu(r){const [,,ng]=r.bt,nc=T.CAN_HANH[ng[0]],dem={Kim:0,Mộc:0,Thủy:0,Hỏa:0,Thổ:0},me=Object.keys(T.SINH).find(k=>T.SINH[k]===nc);
 r.bt.forEach(([c,h])=>{dem[T.CAN_HANH[c]]++;dem[T.CHI_HANH[h]]++});let phu=0,tong=0;
 r.bt.forEach(([c,h],j)=>[[T.CAN_HANH[c],j===2?0:1],[T.CHI_HANH[h],j===1?3:1]].forEach(([x,w])=>{tong+=w;if(x===nc||x===me)phu+=w}));
 const mua=r.bt[1][1],dh=[5,6,7].includes(mua)?'Thủy':[11,0,1].includes(mua)?'Hỏa':null,manh=phu/tong>=.5;
 const KH=T.KHAC,ai=Object.keys(KH).find(k=>KH[k]===nc),can=manh?[T.SINH[nc],KH[nc],ai]:[me,nc];
 return{tru:['Năm','Tháng','Ngày','Giờ'].map((t,j)=>({ten:t,can:CAN[r.bt[j][0]],chi:CHI[r.bt[j][1]],canH:T.CAN_HANH[r.bt[j][0]],chiH:T.CHI_HANH[r.bt[j][1]]})),nguHanh:dem,nhatChu:CAN[ng[0]],nhatHanh:nc,manh,
  loi:['Bạn thuộc hành '+nc+' (can ngày '+CAN[ng[0]]+'), ước lượng '+(manh?'mạnh':'yếu')+' theo tháng sinh và các can chi còn lại.',manh?'Người mạnh cần chỗ để dùng sức: hợp hành '+noi(can)+'.':'Người yếu cần được tiếp sức: hợp hành '+noi(can)+'.',dh?'Sinh '+(dh==='Thủy'?'mùa hạ, khí nóng':'mùa đông, khí lạnh')+' nên cần thêm '+dh+' để cân bằng (Chân Thuyên tr.56-57).':'Sinh mùa ôn hòa, việc cân bằng nóng lạnh không gấp.'],
  van:r.bdv.map(v=>({ten:CAN[v.can]+' '+CHI[v.chi],tu:tron(v.tu),canH:T.CAN_HANH[v.can],chiH:T.CHI_HANH[v.chi]}))}}

function luan(sinh,opt={}){const {khanHan}=require('./han.js');
 const r=T.lap(sinh),nay=opt.namNay,P=phanTich(r),cung=r.cung.map((_,i)=>luanCung(r,P,i)),theo=t=>cung.find(c=>c.ten===t);
 const tuoi=nay-r.L.year+1,dv=daiVan(r,P,tuoi),nam=namLuan(r,dv,opt.tu||nay,opt.so||11),namN=namLuan(r,dv,nay,1)[0],dn=dv.find(x=>x.nay)||null;
 const notes=[...r.notes];if(sinh.y<1975||(sinh.y===1975&&sinh.m<=6))notes.push('Sinh trước giữa năm 1975: giờ đồng hồ ở Việt Nam từng thay đổi theo thời kỳ và vùng, có thể lệch 1 giờ. Nếu giờ sinh gần ranh giới, nên lập thêm lá giờ bên cạnh.');
 const mang=r.mang.split(' ').pop(),q=qh(mang,r.cucHanh),MC={'sinh xuất':['Mạng sinh Cục','tốt nhất',95],'được sinh nhập':['Cục sinh Mạng','tốt vừa',78],'đồng hành':['Mạng Cục đồng hành','hài hòa',70],'bị khắc nhập':['Cục khắc Mạng','kém thuận',35],'khắc xuất':['Mạng khắc Cục','vất vả nhất',22]}[q];
 const M=cung[r.menh],Th=cung[r.than],goc=M.chinh.length?M:cung[M.xung],tags=[...new Set(goc.chinh.flatMap(s=>SAO[s.ten].tag))].slice(0,5);
 const xep=[...cung].sort((a,b)=>b.diem-a.diem),ld=c=>({ten:c.ten,ngan:c.ngan,i:c.i,diem:c.diem,muc:c.muc,ly:[...c.viSao].sort((a,b)=>(c.diem>=50?b.d-a.d:a.d-b.d))[0]?.ly||'',khuyen:c.khuyen});
 const vtt={'Thái Tuế':1,'Quan Phù':1,'Bạch Hổ':1,'Tử Phù':2,'Thiếu Dương':2,'Phúc Đức (sao)':2},v=M.phu.map(p=>vtt[p.ten]).find(Boolean);
 const doan=[(M.chinh.length?'Mệnh ở '+M.chi+' có '+noi(M.chinh.map(s=>s.ten+' ('+s.mhTen+')')):'Mệnh ở '+M.chi+' vô chính diệu, soi theo '+noi(goc.chinh.map(s=>s.ten))+' ở cung đối')+'. '+goc.chinh.map(s=>SAO[s.ten].cung[0]).join(' '),
  Th.ten==='Mệnh'?'Thân cùng cung với Mệnh: trước sau một tính, tự mình quyết định đời mình.':'Thân ở cung '+Th.ten+': từ khoảng 30 tuổi, '+CUNG_TT[Th.ten][1]+' ảnh hưởng nhiều nhất đến đời bạn.'];
 if(v===1)doan.push('Mệnh thuộc nhóm Thái Tuế: có lý tưởng, đứng đắn, trọng lẽ phải (Giảng Minh).');if(v===2)doan.push('Mệnh thuộc nhóm Thiếu Dương: sáng suốt, giỏi cạnh tranh, nhưng thắng bằng mẹo thì khó bền (Giảng Minh).');
 const tk=new Set([M,cung[M.tamHop[0]],cung[M.tamHop[1]],cung[M.xung]].flatMap(c=>[...c.chinh.map(s=>s.ten),...c.phu.map(s=>s.ten),...(c.chinh.some(s=>s.hoa==='Lộc')?['HÓA LỘC']:[])]));
 const nghe=NGHE.map(([ten,ss])=>{const co=ss.filter(s=>tk.has(s));return{ten,co,so:co.length,tong:ss.length}}).sort((a,b)=>b.so/b.tong-a.so/a.tong).slice(0,4);
 const mat=['Mệnh','Quan Lộc','Tài Bạch','Điền Trạch','Phu Thê','Phúc Đức','Tật Ách','Thiên Di'].map(t=>{const c=theo(t);return{ten:c.ngan,cung:t,i:c.i,diem:c.diem,muc:c.muc}});
 return{thongTin:{duong:sinh,am:{ngay:r.L.day,thang:r.L.month,nhuan:r.L.leap,nam:r.L.year,ten:CAN[r.yc]+' '+CHI[r.yh],gio:CHI[r.h]},amDuong:(r.duong?'Dương ':'Âm ')+(r.nam?'nam':'nữ'),mang:r.mang,cuc:r.cucHanh+' '+r.cuc+' cục',mangCuc:{ten:MC[0],muc:MC[1],diem:MC[2]},menh:r.menh,than:r.than,tuoi,luuY:notes},
  tongQuan:{tieuDe:'Mạnh nhất ở '+xep[0].ngan.toLowerCase()+', cần chăm nhất ở '+xep[11].ngan.toLowerCase(),doan,tags,mat,manh:xep.slice(0,3).map(ld),yeu:xep.slice(-3).reverse().map(ld),vanNay:dn,namNay:namN,nghe},
  han:khanHan(r,dv,nay),cung,cachCuc:cachCuc(r,P),daiVan:dv,nam,batTu:batTu(r)}}

// Âm lịch -> dương lịch: dò quanh năm đó, vì công cụ gốc chỉ có chiều ngược lại.
function amSangDuong(d,m,y,nhuan){for(let t=Date.UTC(y,0,15);t<Date.UTC(y+1,2,1);t+=864e5){const x=new Date(t),L=T.lunar(x.getUTCDate(),x.getUTCMonth()+1,x.getUTCFullYear());if(L.day===d&&L.month===m&&L.year===y&&L.leap===!!nhuan)return{y:x.getUTCFullYear(),m:x.getUTCMonth()+1,d:x.getUTCDate()}}return null}
module.exports={luan,amSangDuong,phanTich,daiVan};

},
"han-chuan":(module,exports,require)=>{// Tự tạo bởi chuan-hoa.js
module.exports={"thang":[[3.482,1.589],[2.698,1.406],[4.191,1.894]],"doi":[[2.122,0.634],[1.96,1.034],[3.75,1.542]],"tro":[[1.843,0.855],[1.763,1.121],[3.637,1.376]],"vao":[[1.598,0.952],[1.696,1.143],[3.058,1.402]],"hao":[[1.703,0.871],[1.639,1.193],[2.973,1.477]],"nha":[[0.861,0.543],[1.224,0.839],[2.22,1.046]],"cuoi":[[1.813,1.095],[2.344,1.318],[3.257,1.444]],"con":[[1.721,1.073],[2.38,1.317],[3.101,1.49]],"xa":[[1.155,0.923],[1.643,1.142],[2.78,1.437]],"lo":[[1.659,0.984],[1.567,1.219],[4.398,1.707]],"om":[[2.273,0.805],[1.933,1.081],[3.444,1.257]],"tai":[[1.609,0.864],[1.679,1.109],[3.377,1.248]],"khoe":[[1.354,0.933],[1.751,1.131],[2.563,1.265]]};

},
"han":(module,exports,require)=>{// Khán hạn theo SỰ VIỆC, ba tầng: Gốc (lá số) -> Vận (đại vận) -> Năm (tiểu vận, lưu Thái Tuế, sao lưu, lưu Tứ Hóa).
// Dấu hiệu sao của từng việc: Huyền Vi tr.119-120, Giảng Minh tr.125-126. Sao lưu: Huyền Vi tr.121-122.
// Trọng số và ngưỡng là quy ước của app, CHƯA được kiểm chứng bằng chuyện thật.
'use strict';
const T=require('./lap-la-so.js'),CHUAN=require('./han-chuan.js');
const {CHI,TUHOA,HOA,MH}=T,m12=x=>((x%12)+12)%12,m10=x=>((x%10)+10)%10;
const s=(t,o={})=>{t.split(',').forEach(x=>{const[a,b]=x.split(':');o[a.trim()]=+b});return o};
// cung: cung chính và cung phụ. tot: 1 tốt, -1 xấu, 0 trung tính. h: chỉ tính khi sao hãm, v: chỉ tính khi sao sáng
const VIEC=[
{id:'thang',mat:'Sự nghiệp',tot:1,tuoi:[15,70],ten:'Có bước tiến: thi đỗ, lên vị trí hoặc được ghi nhận',ngan:'Thăng tiến',khuyen:'Chủ động nhận việc khó, nộp hồ sơ, xin cơ hội.',cung:s('Quan Lộc:1,Mệnh:.4,Thiên Di:.4'),sao:s('Văn Xương:1,Văn Khúc:1,Thiên Khôi:1,Thiên Việt:1,Tả Phù:.7,Hữu Bật:.7,Long Trì:.5,Phượng Các:.5,Hồng Loan:.3,Thiên Hỉ:.3,Thiên Mã:.5,Thai Phụ:.5,Phong Cáo:.5,Quốc Ấn:.5,Lưu Lộc Tồn:.5')},
{id:'doi',mat:'Sự nghiệp',tot:0,tuoi:[18,65],ten:'Đổi việc, đổi vai trò hoặc đi làm xa',ngan:'Đổi việc, đi xa',khuyen:'Chuẩn bị trước, chỉ đổi khi đã có chỗ mới chắc chắn.',cung:s('Quan Lộc:1,Thiên Di:.8'),sao:s('Thiên Đồng:1,Thiên Mã:1.2,Lưu Thiên Mã:1.4,Phá Quân:1,Thất Sát:.7,Thiên Cơ:.7,Thiên Không:.4')},
{id:'tro',mat:'Sự nghiệp',tot:-1,tuoi:[18,70],ten:'Công việc trắc trở, tranh cãi hoặc vướng giấy tờ',ngan:'Trắc trở, thị phi',khuyen:'Giữ lời nói, soát kỹ hợp đồng, tránh đối đầu cấp trên.',cung:s('Quan Lộc:1,Nô Bộc:.5'),sao:s('Cự Môn h:1,Thái Tuế:.5,Lưu Thái Tuế:.5,Quan Phù:.6,Tuế Phá:.6,Đà La:.8,Lưu Đà La:.8,Kình Dương:.6,Lưu Kình Dương:.6,Thiên Hình:1,Địa Không:.7,Địa Kiếp:.7,Phục Binh:.5')},
{id:'vao',mat:'Tiền tài',tot:1,tuoi:[20,80],ten:'Tiền vào khá hơn các năm khác',ngan:'Tiền vào',khuyen:'Trích một phần để dành ngay khi có tiền.',cung:s('Tài Bạch:1,Điền Trạch:.5'),sao:s('Vũ Khúc v:1,Tham Lang v:1,Lộc Tồn:1.3,Lưu Lộc Tồn:1.3,Thiên Mã:.6,Lưu Thiên Mã:.4,Thiên Phủ:.8,Thái Âm v:.8')},
{id:'hao',mat:'Tiền tài',tot:-1,tuoi:[20,80],ten:'Hao tiền: chi lớn, mất mát hoặc bị kẹt vốn',ngan:'Hao tiền',khuyen:'Không cho vay, bảo lãnh, đầu cơ; giữ quỹ dự phòng.',cung:s('Tài Bạch:1,Điền Trạch:.5'),sao:s('Địa Không:1,Địa Kiếp:1,Đại Hao:.9,Tiểu Hao:.9,Thiên Không:.8,Kình Dương:.5,Đà La:.5,Lưu Kình Dương:.5,Lưu Đà La:.5,Phá Quân h:.7')},
{id:'nha',mat:'Tiền tài',tot:0,tuoi:[22,75],ten:'Mua, xây, sửa nhà hoặc chuyển chỗ ở',ngan:'Nhà cửa',khuyen:'Kiểm tra pháp lý kỹ, không vay quá sức.',cung:s('Điền Trạch:1'),sao:s('Thái Âm v:.7,Thiên Phủ:.6,Thất Sát:.5,Thiên Đồng:.7,Thiên Mã:.5,Lưu Thiên Mã:.6,Lộc Tồn:.5,Lưu Lộc Tồn:.5')},
{id:'cuoi',mat:'Gia đạo',tot:1,tuoi:[18,42],ten:'Duyên đến: yêu đương, cưới hỏi hoặc gắn bó hơn',ngan:'Duyên, cưới hỏi',khuyen:'Dành thời gian cho người thương, chuyện nghiêm túc dễ thành.',cung:s('Phu Thê:1'),sao:s('Đào Hoa:1.2,Hồng Loan:1.2,Thiên Hỉ:1.2,Thiên Riêu:.4,Hỷ Thần:.7,Thanh Long:.6,Long Trì:.6,Phượng Các:.6,Tả Phù:.5,Hữu Bật:.5,Thái Dương:.4,Thái Âm:.4')},
{id:'con',mat:'Gia đạo',tot:1,tuoi:[21,43],ten:'Tin vui con cái hoặc nhà thêm người',ngan:'Tin vui con cái',khuyen:'Chỉ là dấu hiệu tham khảo, chuyện sinh con hãy hỏi bác sĩ.',cung:s('Tử Tức:1'),sao:s('Thai:1.2,Trường Sinh:.8,Đế Vượng:.8,Hồng Loan:.7,Đào Hoa:.7,Thiên Hỉ:.8,Hỷ Thần:.6,Thanh Long:.6,Long Trì:.5,Phượng Các:.5,Tả Phù:.4,Hữu Bật:.4')},
{id:'xa',mat:'Gia đạo',tot:-1,tuoi:[18,75],ten:'Tình cảm bất hòa hoặc xa cách',ngan:'Bất hòa, xa cách',khuyen:'Nói chuyện sớm, đừng để dồn; tránh quyết định lúc nóng.',cung:s('Phu Thê:1'),sao:s('Cô Thần:.9,Quả Tú:.9,Thiên Hình:.9,Địa Không:.7,Địa Kiếp:.7,Đà La:.7,Lưu Đà La:.7,Kình Dương:.5,Lưu Kình Dương:.5,Thiên Riêu:.4,Cự Môn:.4')},
{id:'lo',mat:'Gia đạo',tot:-1,tuoi:[6,90],ten:'Trong nhà có chuyện buồn hoặc phải lo cho người thân',ngan:'Lo cho người thân',khuyen:'Hỏi thăm cha mẹ nhiều hơn, nhắc người nhà khám định kỳ.',cung:s('Phụ Mẫu:1,Phúc Đức:.7,Huynh Đệ:.5'),sao:s('Tang Môn:1,Lưu Tang Môn:1.2,Bạch Hổ:.8,Lưu Bạch Hổ:1,Thiên Khốc:.7,Lưu Thiên Khốc:.8,Thiên Hư:.5,Lưu Thiên Hư:.6,Điếu Khách:.8,Thiên Cơ h:.4')},
{id:'om',mat:'Sức khỏe',tot:-1,tuoi:[3,90],ten:'Đau ốm, mệt mỏi hoặc mất ngủ kéo dài',ngan:'Ốm, mệt',khuyen:'Khám tổng quát, ngủ đủ, giảm rượu bia. Có triệu chứng thì gặp bác sĩ.',cung:s('Tật Ách:1,Mệnh:.5,Phúc Đức:.4'),sao:s('Bệnh Phù:1,Kình Dương:.8,Đà La:.8,Lưu Kình Dương:.7,Lưu Đà La:.7,Hỏa Tinh:.8,Linh Tinh:.8,Thiên Khốc:.5,Thiên Hư:.5,Tang Môn:.5,Bạch Hổ:.5')},
{id:'tai',mat:'Sức khỏe',tot:-1,tuoi:[5,85],ten:'Va chạm, trầy xước, thương tích hoặc phải can thiệp y tế',ngan:'Va chạm, thương tích',khuyen:'Đi lại cẩn thận, không lái xe khi mệt hoặc đã uống rượu.',cung:s('Tật Ách:1,Thiên Di:.6'),sao:s('Thiên Hình:1.1,Kình Dương:.8,Lưu Kình Dương:.8,Bạch Hổ:.7,Lưu Bạch Hổ:.7,Địa Không:.6,Địa Kiếp:.6,Thất Sát:.6,Lưu Hà:.4,Thiên Mã:.4,Lưu Thiên Mã:.5')},
{id:'khoe',mat:'Sức khỏe',tot:1,tuoi:[8,90],ten:'Sức khỏe hồi phục, qua được chuyện khó chịu cũ',ngan:'Hồi phục',khuyen:'Giữ nếp tập luyện và ăn ngủ đang có.',cung:s('Tật Ách:1'),sao:s('Thiên Lương:1,Thiên Đồng v:.8,Giải Thần:1,Thiên Giải:.6,Địa Giải:.6,Thiên Quan:.6,Thiên Phúc:.6,Thiên Đức:.4,Nguyệt Đức:.4,Long Đức:.4')}];
const MAT=['Sức khỏe','Sự nghiệp','Gia đạo','Tiền tài'];
const HE=[1,0,0,0,.4,0,.5,0,.4,0,0,0]; // chính cung, tam hợp, xung chiếu
function luuSao(nc,nh){const lt=[2,3,5,6,5,6,8,9,11,0][nc],o={'Lưu Lộc Tồn':lt,'Lưu Kình Dương':m12(lt+1),'Lưu Đà La':m12(lt-1),'Lưu Thái Tuế':nh,'Lưu Tang Môn':m12(nh+2),'Lưu Bạch Hổ':m12(nh+8),'Lưu Thiên Khốc':m12(6-nh),'Lưu Thiên Hư':m12(6+nh),'Lưu Thiên Mã':[2,11,8,5][nh%4]};return o}
// điểm dấu hiệu nhìn từ một cung: sao trong cung, tam hợp, xung chiếu
function dauHieu(v,vt,tu,ghi){let t=0;for(const k in v.sao){let ten=k,dk='';if(/ [hv]$/.test(k)){ten=k.slice(0,-2);dk=k.slice(-1)}const p=vt[ten];if(p===undefined)continue;
 if(dk){const b=MH[ten][p];if(dk==='h'?b!=='H':!'MVĐ'.includes(b))continue}const d=HE[m12(p-tu)]*v.sao[k];if(d){t+=d;if(ghi)ghi.push([ten,d])}}return t}
const cham=(v,ci,p)=>{let t=0;for(const c in v.cung)t+=v.cung[c]*HE[m12(p-ci[c])];return t};
function hoaVao(v,ci,pos,can,ghi){let t=0;TUHOA[can].forEach((sao,j)=>{for(const c in v.cung)if(pos[sao]===ci[c]){const d=v.cung[c]*(j===3?(v.tot===1?-1.2:v.tot===0?.3:1.8):(v.tot===1?[1.5,1.1,1.1][j]:v.tot===0?[1,.8,.6][j]:-.6));t+=d;if(ghi&&d>0)ghi.push([HOA[j],sao,c,d])}});return t}
function nen(r){if(r._nen)return r._nen;const ci={};r.cung.forEach((c,i)=>ci[c.ten]=i);return r._nen={ci,goc:VIEC.map(v=>{let t=hoaVao(v,ci,r.pos,r.yc);for(const c in v.cung)t+=v.cung[c]*dauHieu(v,r.pos,ci[c]);return t}),van:{}}}
function tho(r,Y,k,ghi){ // điểm thô ba tầng của việc thứ k trong năm Y
 const n=nen(r),v=VIEC[k],nc=m10(Y+6),nh=m12(Y+8),x=T.namXem(r,Y),tv=CHI.indexOf(/\((.+)\)/.exec(x.tieuVanNamNu)[1]),tuoi=x.age,d=r.cung.findIndex(c=>tuoi>=c.dv&&tuoi<c.dv+10);
 let V=0;if(d>=0){if(!n.van[d])n.van[d]=VIEC.map(w=>dauHieu(w,r.pos,d)+2*cham(w,n.ci,d)+hoaVao(w,n.ci,r.pos,r.canCung(d)));V=n.van[d][k]}
 const vt=n['l'+Y]||(n['l'+Y]={...r.pos,...luuSao(nc,nh)}),g1=ghi&&[],g2=ghi&&[];
 const N=dauHieu(v,vt,tv,g1)+.5*dauHieu(v,vt,nh)+2*cham(v,n.ci,tv)+1.2*cham(v,n.ci,nh)+hoaVao(v,n.ci,r.pos,nc,g2);
 if(ghi)Object.assign(ghi,{tv,nh,g1,g2,d});return[n.goc[k],V,N]}
function xet(r,Y,k,dv,ghi){const a=tho(r,Y,k,ghi),v=VIEC[k],z=a.map((x,i)=>(x-CHUAN[v.id][i][0])/CHUAN[v.id][i][1]),tuoi=Y-r.L.year+1,D=dv.find(x=>tuoi>=x.tu&&tuoi<=x.den),gm=T.diemNam(r.yc,m10(Y+6));
 const lech=v.tot*((gm-6)*.08+((D?D.diem:50)-50)*.006);
 return{z,rieng:.1*z[0]+.2*z[1]+.7*z[2]+lech,diem:.2*z[0]+.3*z[1]+.5*z[2]+lech,tang:[z[0]>.25,z[1]>.4,z[2]>.7]}}
function lyDo(r,k,g,tang){const v=VIEC[k],o=[],q=[1,0,0,0,'tam hợp với',0,'xung chiếu với',0,'tam hợp với'],ci=nen(r).ci;
 for(const[ten,p]of[['Tiểu vận',g.tv],['Lưu Thái Tuế',g.nh]]){const c=Object.keys(v.cung).sort((a,b)=>v.cung[b]*HE[m12(p-ci[b])]-v.cung[a]*HE[m12(p-ci[a])])[0],h=q[m12(p-ci[c])];if(h&&v.cung[c]>=.5)o.push(ten+(h===1?' vào đúng cung ':' '+h+' cung ')+c)}
 const S=g.g1.sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]);if(S.length)o.push('Hạn gặp '+S.join(', '));
 g.g2.sort((a,b)=>b[3]-a[3]).slice(0,1).forEach(h=>o.push(h[1]+' lưu Hóa '+h[0]+' ở cung '+h[2]));
 o.push('Trùng: '+(['lá số gốc','đại vận','năm'].filter((_,i)=>tang[i]).join(', ')||'chưa rõ tầng nào'));return o}
function mot(r,Y,k,dv){const g={},x=xet(r,Y,k,dv,g),v=VIEC[k];return{id:v.id,mat:v.mat,tot:v.tot,ten:v.ten,ngan:v.ngan,khuyen:v.khuyen,nam:Y,tuoi:Y-r.L.year+1,so:x.tang.filter(Boolean).length,diem:Math.round(x.diem*100)/100,lyDo:lyDo(r,k,g,x.tang)}}
const hopTuoi=(v,t)=>t>=v.tuoi[0]&&t<=v.tuoi[1];
function chon(r,tu,den,dv,toiDa){ // việc nổi bật nhất từng mặt trong một khoảng năm
 const o={};MAT.forEach(m=>{const ds=[];VIEC.forEach((v,k)=>{if(v.mat===m)for(let Y=tu;Y<=den;Y++)if(hopTuoi(v,Y-r.L.year+1)){const x=xet(r,Y,k,dv);const so=x.tang.filter(Boolean).length;if(x.tang[2]&&so>=2&&x.diem>.5)ds.push({Y,k,d:x.diem+5});else if(so>=1&&x.z[2]>.3&&x.diem>.1)ds.push({Y,k,d:x.diem,nhe:1})}});
  ds.sort((a,b)=>b.d-a.d);const lay=[];for(const x of ds){if(lay.length>=(x.nhe?2:toiDa))break;if(lay.some(y=>y.Y===x.Y||(y.k===x.k&&Math.abs(y.Y-x.Y)<3))||lay.filter(y=>y.k===x.k).length>=2)continue;lay.push(x)}
  o[m]=lay.sort((a,b)=>a.Y-b.Y).map(x=>mot(r,x.Y,x.k,dv))});return o}
function motNam(r,Y,dv){const tuoi=Y-r.L.year+1;return MAT.map(m=>{let b=null,t=-9,x=-9;VIEC.forEach((v,k)=>{if(v.mat!==m||!hopTuoi(v,tuoi))return;const q=xet(r,Y,k,dv);if(v.tot===1)t=Math.max(t,q.rieng);if(v.tot===-1)x=Math.max(x,q.rieng);if(!b||q.rieng>b.d)b={k,d:q.rieng}});
 const T_=Math.max(t,0),X=Math.max(x,0),h=T_-X;return{mat:m,muc:!b?0:h>.45?1:h<-.45?-1:0,viec:b&&b.d>.25?mot(r,Y,b.k,dv):null}})}
function khanHan(r,dv,nay){const sinh=r.L.year;return{qua:chon(r,Math.max(sinh+2,1900),nay,dv,4),toi:chon(r,nay+1,nay+10,dv,3),namToi:motNam(r,nay+1,dv),muoiNam:Array.from({length:10},(_,j)=>{const Y=nay+1+j;return{nam:Y,mat:motNam(r,Y,dv)}})}}
module.exports={khanHan,VIEC,MAT,tho};

},
"sinh":(module,exports,require)=>{// Kiểm tra dữ liệu ngày sinh, dùng chung cho máy chủ và bản web tĩnh.
'use strict';
const {amSangDuong}=require('./luan.js');
const namVN=()=>+new Intl.DateTimeFormat('en',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric'}).format(new Date());
class Loi extends Error{constructor(ma,tin){super(tin);this.ma=ma}}
const loi=(ma,tin)=>{throw new Loi(ma,tin)};
function docSinh(b){
 const ten=String(b.ten||'').trim().slice(0,60);if(!ten)loi(400,'Bạn chưa nhập tên');
 const so=(v,a,z,t)=>{const n=Number(v);if(v===''||v==null||!Number.isInteger(n)||n<a||n>z)loi(400,t+' không hợp lệ');return n};
 let d=so(b.ngay,1,31,'Ngày'),m=so(b.thang,1,12,'Tháng'),y=so(b.nam,1900,namVN()+1,'Năm');const hh=so(b.gio,0,23,'Giờ'),mm=so(b.phut,0,59,'Phút');
 if(b.gioi!=='nam'&&b.gioi!=='nu')loi(400,'Bạn chưa chọn nam hay nữ');
 if(b.lich==='am'){const x=amSangDuong(d,m,y,b.nhuan);if(!x)loi(400,b.nhuan?'Năm đó không có tháng nhuận này':'Ngày âm lịch này không tồn tại');({y,m,d}=x)}
 const t=new Date(Date.UTC(y,m-1,d));if(t.getUTCMonth()!==m-1||t.getUTCDate()!==d)loi(400,'Ngày này không tồn tại');
 return{ten,sinh:{y,m,d,hh,mm,nam:b.gioi==='nam'}}}
module.exports={namVN,Loi,loi,docSinh};

}},C={},R=n=>{n=n.replace(/^\.\/|\.js$/g,'');if(!C[n]){const m=C[n]={exports:{}};M[n](m,m.exports,R)}return C[n].exports};R.main=null;
const S=R('sinh'),L=R('luan'),K='tuvi-la-so';
const doc=()=>{try{const x=JSON.parse(localStorage.getItem(K));return Array.isArray(x)?x:[]}catch{return[]}},ghi=x=>{try{localStorage.setItem(K,JSON.stringify(x))}catch{throw Error('Trình duyệt không cho lưu dữ liệu, hãy tắt chế độ ẩn danh')}};
window.goiTaiMay=async(m,p,b)=>{
 if(p==='/api/toi')return{ten:'',sdt:''};const u=new URL(p,'http://x'),id=u.pathname.split('/')[3],ds=doc();
 if(!id){if(m==='GET')return ds;const s=S.docSinh(b),x={id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),...s,tao:Date.now()};ghi([x,...ds]);return{id:x.id}}
 const x=ds.find(a=>a.id===id);if(!x)throw Error('Không tìm thấy lá số');
 if(m==='DELETE'){ghi(ds.filter(a=>a!==x));return{}}
 if(m==='PUT'){Object.assign(x,S.docSinh(b));ghi(ds);return{id}}
 const nay=S.namVN(),tu=Number(u.searchParams.get('tu'))||nay;return{id,ten:x.ten,namNay:nay,...L.luan(x.sinh,{namNay:nay,tu:Math.max(x.sinh.y,Math.min(x.sinh.y+110,tu))})}};
})();
