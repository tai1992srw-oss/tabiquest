// ドット絵の名所の共通の描画（2026-11-25、鎌倉高校前の作りを、名所ごとの設定で動かせる形にしたもの）
// 絵は Codex の元の絵を tools/make_<名所>.py で層に分けたもの。コードでは絵を描き足さない
//   層：空／景色／手前（動く物より前にあるもの）／キャラ
//   差分：昼の絵・夜の絵・雪の絵（どれも同じ位置）と、空（朝・夕暮れ・夜・曇り・冬）を組み合わせる
//   印（景色の G）：1＝海のきらめき 2＝街灯の灯り 3＝窓（夜にまたたく） 4＝イルミネーションの電球（夜にまたたく） 5＝観覧車の輪（夜に色が回る。B＝角度） 6＝提灯（夕暮れ・夜に灯る） 7＝ライトアップする建物（夕暮れに灯る。夜は夜の絵）
//                  8＝信号の赤（車の青のあいだは消える） 9＝信号の青（車の青のあいだ灯る） 10＝大きな画面（色がときどき変わる。B＝画面の番号） 11＝葉（風でゆれる。冬と雪の日はゆれない）
//                  12＝寄せる波（白い波のすじが岸へ走る。B＝岸までの近さ 0〜255） 13＝滝（白いすじが下へ流れる） 14＝川の流れ（B＝流れの向き 0〜255＝0〜360度）
//                  15＝看板（夕暮れに灯り、夜はときどき点いたり消えたりする。B＝看板の番号） 16＝ちょうちん（いつも風でゆれる。夕暮れ・夜に灯る） 30＝布のゆれ（旗・のれん。灯らない）
//                  （12・14 の B は 62〜66 と 126〜130 をさける：B＝64 は動く物の clip、B＝128 は水に空を映す印のため）
//                  17＝水そうの光のゆらめき 18＝木もれ日の影（風でゆれる） 19＝街（雲の影が流れる・夜は窓がまたたく）
//                  20＝雲の影が流れる（昼だけ。夜の窓のまたたきはなし。宮崎の草原・社殿・谷）
//                  21＝水面のゆらぎ（映りこみ・水の色が横に小さくゆれる。昼も夜も。福岡の川・港） 22＝夜に色が変わるライトアップ（夜だけ、ゆっくり色が回る。福岡タワー）
//                  23＝光の道（晴れた日の夕方、cfg.light の季節だけ、夕日の金色に光ってきらめく。宮地嶽神社の参道と海）
//                  24＝灯りのゆらぎ 25＝ガラスにいまの空が映る（22 のタワーのガラスも、昼は空を映す）
//   景色の B＝64：動く物（movers の clip）が見えてよいマス（水そうの中など）
import { loadTextures, palTex, setPal, makeLayer, makeChara, makeParticles, charaLods } from '../card.js';
import { loadParts, loadPartsFull, applyParts } from '../chara2.js';
import { TIME, TIME_GRAY, WEATHER, tint, both, mix, kindOf, season, gradeChara, charaPlace, placeChara } from './look.js';
const THREE = window.THREE;

// 海のマス（B＝128。寄せる波の印12のマスも海）：空の差分を使うとき、空を上下に反転して映す（uRefl＝水面の行。0なら映さない）
// 夕焼け（uReflE＝水面の行）：波の暗い所はすみれ色、明るい所は空の色（オレンジを暗くすると、にごった緑に見えるため）
const FRAG = `uniform sampler2D tSky,tSkyPal; uniform float uRefl,uReflE,uGo,uSway,uLight,uGlass,uHazeY; uniform vec2 uSkyOff;
  void main(){ vec2 px=floor(vUv*uSize); px.y=uSize.y-1.-px.y; if(hidden(px)) discard; vec2 s=px-uOff; vec4 t=smp(s); if(t.a<.5) discard;
  vec3 c=pal(t.r); float fl=floor(t.g*255.+.5), ph=hash(s);
  if((uRefl>.5 || uReflE>.5) && (abs(t.b*255.-128.)<2. || (fl>11.5 && fl<12.5) || (fl>13.5 && fl<14.5 && uSway>-1.))){ vec2 q=vec2(px.x-uSkyOff.x+floor(sin(px.y*1.7+uF*.3)*2.), 2.*max(uRefl,uReflE)-px.y);
    vec4 k=texture2D(tSky,clamp((q+.5)/uSize,0.,1.)*vec2(1.,-1.)+vec2(0.,1.)); vec3 r=texture2D(tSkyPal,vec2((floor(k.r*255.+.5)+.5)/256.,.5)).rgb;
    c=uReflE>.5 ? mix(vec3(.227,.173,.408), r*1.04, clamp((lum(c)-.2)*1.9,0.,1.)) : r*(.72+.9*(lum(c)-.45)); }
  if(fl>.5 && fl<1.5 && uStretch>.5){ float q=mod(ph*14.+uF,14.); if(q<2.) c=mix(c,uNight>.25&&uNight<.75?vec3(1.,.82,.5):vec3(1.),uNight>.75?.35:.7); else if(q<4.) c*=.9; }
  if(fl>1.5 && fl<2.5 && uNight>.25){ c=mix(c,vec3(1.,.86,.55),uNight>.75?.25:.6); c*=1.+.06*sin(uF*.9+ph*6.); }
  if(fl>2.5 && fl<3.5 && uNight>.75 && fract(ph*7.)<.12 && mod(ph*60.+uF,60.)<3.) c*=.45;
  if(fl>4.5 && fl<5.5 && uNight>.75 && lum(c)>.45){ float h=fract(t.b*3.+uF/32.); vec3 pc=h<.2?vec3(1.,.35,.54):h<.4?vec3(1.,.78,.34):h<.6?vec3(.42,.94,.75):h<.8?vec3(.35,.7,1.):vec3(.75,.48,1.); c=mix(c,pc,.65); }
  if(fl>5.5 && fl<6.5 && uNight>.25){ c=mix(c,vec3(1.,.5,.25),uNight>.75?.15:.35)*(1.+.08*sin(uF*.7+ph*9.)); }
  if(fl>6.5 && fl<7.5 && uNight>.25 && uNight<.75){ c=mix(c,vec3(1.,.64,.26),.5)*1.14; }
  if(fl>3.5 && fl<4.5 && uNight>.75){ float q=fract(ph*17.3+floor(uF/3.+ph*5.)*.618); c*=q<.22?.55:q>.9?1.35:1.; }
  if(fl>7.5 && fl<8.5 && uGo>.5) c*=.32;
  if(fl>8.5 && fl<9.5 && uGo>.5) c=mix(c,vec3(.3,1.,.82),.85);
  if(fl>9.5 && fl<10.5){ float id=floor(t.b*255.+.5), k=mod(id*3.+floor(uF/60.+id*.37),5.); vec3 sc=k<1.?vec3(.35,.75,1.):k<2.?vec3(1.,.45,.7):k<3.?vec3(.45,1.,.6):k<4.?vec3(1.,.85,.35):vec3(.75,.55,1.);
    c=mix(c,sc*(.55+.6*lum(c)),.6); if(mod(s.y+floor(uF/2.),3.)<1.) c*=.93; if(mod(s.x+s.y*.5-uF*1.2+id*17.,48.)<3.) c=mix(c,vec3(1.),.4); }
  if(fl>10.5 && fl<11.5 && uSway>.5){ float dx=floor(sin(s.y*.21+s.x*.07-uF*.23)*sin(s.x*.11+uF*.07)*1.6+.5); vec4 t2=smp(s+vec2(dx,0.)); if(abs(t2.g*255.-11.)<.5) c=pal(t2.r); }
  if(fl>11.5 && fl<12.5){ float cv=sin(s.x*.11)*.05+sin(s.x*.29+1.7)*.025, w=fract(t.b*3.-uF/150.+cv), a=smoothstep(0.,.04,w)*(1.-smoothstep(.04,.14,w));
    a*=step(.35,hash(vec2(floor(s.x/2.),floor(t.b*40.)+floor(uF/7.)))); c=mix(c,vec3(.95,.98,1.)*(uNight>.75?.5:1.),a*(uNight>.25&&uNight<.75?.35:.85)); }
  if(fl>12.5 && fl<13.5){ float w=fract((s.y-uF*.7)/8.+hash(vec2(s.x,3.))*4.); c=w<.3?mix(c,vec3(1.)*(uNight>.75?.6:1.),.45):c*.93; }
  if(fl>13.5 && fl<14.5){ float an=t.b*6.2832; vec2 d=vec2(cos(an),sin(an)); float al=dot(s,d), ac=dot(s,vec2(-d.y,d.x)); float w=fract((al-uF*.35)/10.+hash(vec2(floor(ac/2.),5.))*3.);
    if(w<.22) c=mix(c,vec3(.96,.99,1.)*(uNight>.75?.55:1.),lum(c)>.45?.55:.25); }
  if(fl>14.5 && fl<15.5){ if(uNight>.25 && uNight<.75) c=mix(c,c*1.45+.12,.6); if(uNight>.75 && hash(vec2(t.b*255.,floor(uF/22.)))<.14) c*=.38; }
  if(fl>15.5 && fl<16.5){ float dx=floor(sin(uF*.09+s.x*.05)*1.3+.5); vec4 t2=smp(s+vec2(dx,0.)); if(abs(t2.g*255.-16.)<.5) c=pal(t2.r); if(uNight>.25) c=mix(c,vec3(1.,.55,.3),uNight>.75?.12:.3)*(1.+.08*sin(uF*.7+ph*9.)); }
  if(fl>29.5 && fl<30.5){ float dx=floor(sin(uF*.11+s.y*.22+s.x*.04)*1.4+.5); vec4 t2=smp(s+vec2(dx,0.)); if(abs(t2.g*255.-30.)<.5) c=pal(t2.r); c*=1.+.13*sin(uF*.16-s.x*.55+s.y*.18); }   // 30：布のゆれ（旗・のれん・幕・パラソル。行ごとにずれて波打ち、明暗の波が横に流れる。夜に灯らない。2026-12-05 千葉）
  if(fl>16.5 && fl<17.5){ float w=sin(s.x*.06+s.y*.03-uF*.05)+.5*sin(s.x*.025-s.y*.05-uF*.03); c*=1.+.06*w; }   // 17：水そうの光のゆらめき（2026-12-02 くりた「おっきなドットがダサい」で、丸い光のかたまりをやめ、なめらかな明るさの波だけに）
  if(fl>17.5 && fl<18.5 && uSway>.5){ float dx=floor(sin(s.y*.37+s.x*.05-uF*.31)*sin(s.x*.13+uF*.09)*1.8+.5); vec4 t2=smp(s+vec2(dx,0.)); if(abs(t2.g*255.-18.)<.5) c=pal(t2.r); }
  if(fl>18.5 && fl<19.5){ if(uNight<.25 && uStretch>.5){ float b=sin((s.x+s.y*.5)*.045-uF*.012)+.6*sin((s.x-s.y*.3)*.09-uF*.02); if(b>.9) c*=.8; }
    if(uNight>.75 && fract(ph*7.)<.15 && mod(ph*50.+uF,50.)<4.) c*=.45; }
  if(fl>19.5 && fl<20.5 && uNight<.25 && uStretch>.5){ float b=sin(s.x*.018+s.y*.011-uF*.006)+.55*sin(s.x*.031-s.y*.017-uF*.009+1.3)+.3*sin(s.x*.07+s.y*.05-uF*.013); c*=1.-.13*smoothstep(.55,1.25,b)-.04*step(1.25,b)*step(.5,hash(s)); }
  if(fl>20.5 && fl<21.5 && uRefl<.5 && uReflE<.5){ float dx=floor(sin(s.y*.9+uF*.11)*sin(s.y*.13-uF*.05+s.x*.02)*2.2+.5); vec4 t2=smp(s+vec2(dx,0.)); if(abs(t2.g*255.-21.)<.5) c=pal(t2.r); if(uNight<.25 && uStretch>.5 && mod(ph*40.+uF*.5,40.)<1.5 && lum(c)>.5) c=mix(c,vec3(1.),.45); }
  if(fl>22.5 && fl<23.5 && uLight>.5){ c=mix(c,vec3(1.,.74,.38)*(.55+.75*lum(c)),.62); if(mod(ph*30.+uF*.4,30.)<1.5) c=mix(c,vec3(1.,.95,.8),.5); }
  if(uGlass>.5 && ((fl>21.5 && fl<22.5) || (fl>24.5 && fl<25.5))){ vec4 k=texture2D(tSky,clamp((vec2(px.x-uSkyOff.x,px.y)+.5)/uSize,0.,1.)*vec2(1.,-1.)+vec2(0.,1.)); vec3 r=texture2D(tSkyPal,vec2((floor(k.r*255.+.5)+.5)/256.,.5)).rgb; c=mix(c,r*(.62+.5*lum(c)),.82); }   // 25（と22）：ガラスにいまの空が映る（昼・雪の絵のとき）
  if(fl>28.5 && fl<29.5 && uGlass>.5){ float hy=uHazeY>.5?uHazeY:px.y; vec3 r=vec3(0.); for(int q=-5;q<=5;q++){ vec4 k=texture2D(tSky,clamp((vec2(px.x-uSkyOff.x+float(q)*6.,hy)+.5)/uSize,0.,1.)*vec2(1.,-1.)+vec2(0.,1.)); r+=texture2D(tSkyPal,vec2((floor(k.r*255.+.5)+.5)/256.,.5)).rgb; } r/=11.; c=mix(c,r*(.72+.45*lum(c)),.5); }   // 29：遠くの山のかすみ（いまの空の色をうすく重ねる。色は hazeY の行＝稜線のすぐ上の空を横にならしたもの。高尾山・昭和記念公園）
  if(fl>23.5 && fl<24.5){ c*=1.+.07*sin(uF*.045); }   // 24：灯りがそろってゆっくり明るくなる（いつも。関門トンネルの照明と、床・天井に映った光）
  if(fl>25.5 && fl<26.5){ float w=sin(s.x*.05-uF*.025); c*=1.+.1*smoothstep(.3,1.,w); }   // 26：光の波が横に流れる（関門トンネルの海の色の帯）
  if(fl>26.5 && fl<27.5 && uNight>.75){ float h=.5+.5*sin(uF/520.); vec3 pc=mix(vec3(.45,.72,1.),vec3(.74,.46,1.),h); c=mix(c,pc*(.6+.7*lum(c)),.55); }   // 27：夜、塔ぜんたいが同じ色で、水色（粋）とむらさき（雅）のあいだをゆっくり行き来する（スカイツリー）
  if(fl>27.5 && fl<28.5 && uNight>.75){ float w=fract((s.y*.6+s.x*.25)/90.-uF/900.); vec3 pc=w<.25?vec3(.35,.6,1.):w<.5?vec3(1.,.45,.75):w<.75?vec3(.5,1.,.7):vec3(1.,.8,.35); c=mix(c,pc*(.5+.8*lum(c)),.4); }   // 28：夜のプロジェクションマッピング（かべに色の帯がゆっくり流れる。都庁）
  if(fl>21.5 && fl<22.5 && uNight>.75){ float h=fract(uF/900.+s.y*.004); vec3 pc=h<.25?vec3(.45,.6,1.):h<.5?vec3(.75,.45,1.):h<.75?vec3(1.,.5,.7):vec3(.4,.95,.9); c=mix(c,pc*(.55+.7*lum(c)),.55); }
  if(uWet>.5 && s.y>uSize.y*.72 && lum(c)<.62 && mod(ph*26.+uF*.5,26.)<1.) c=mix(c,vec3(.78,.82,.92),.4);
  gl_FragColor=vec4(c,1.); }`;

// 横にずれて動く物（電車・船）。uWet＝左右反転
const SPRITE = `void main(){ vec2 px=floor(vUv*uSize); px.y=uSize.y-1.-px.y; vec2 s=px; if(uWet>.5) s.x=uSize.x-1.-s.x;
  vec4 t=smp(s); if(t.a<.5) discard; gl_FragColor=vec4(pal(t.r),1.); }`;
// カモメ：2コマを横に並べた絵。uOff.x がコマ番号
const GULL = `void main(){ vec2 px=floor(vUv*uSize); px.y=uSize.y-1.-px.y; vec2 s=px; if(uWet>.5) s.x=uSize.x-1.-s.x;
  vec4 t=texture2D(tIdx,(vec2(s.x+uOff.x*uSize.x,s.y)+.5)/vec2(uSize.x*2.,uSize.y)*vec2(1.,-1.)+vec2(0.,1.)); if(t.a<.5) discard; gl_FragColor=vec4(pal(t.r),1.); }`;

// 季節の花の層（2026-12-01、生駒高原）：景色と同じずれで重ねる
const OVL = `void main(){ vec2 px=floor(vUv*uSize); px.y=uSize.y-1.-px.y; if(hidden(px)) discard; vec2 s=px-uOff; vec4 t=smp(s); if(t.a<.5) discard; gl_FragColor=vec4(pal(t.r),1.); }`;
// 霧・雲海（2026-12-01、宮崎）：Codex が昼の絵に霧を足した絵との差から作った層（make_haze.py）。R＝色番号、G＝こさ。uAmt＝全体のこさ（その場で濃くなったり薄くなったりする）
const HAZE = `uniform float uAmt; void main(){ vec2 px=floor(vUv*uSize); px.y=uSize.y-1.-px.y; if(hidden(px)) discard; vec2 s=px-uOff; vec4 t=smp(s); if(t.a<.5) discard;
  float a=t.g*uAmt*(.8+.2*sin(s.x*.05+s.y*.03+uF*.02)); if(a<.02) discard; gl_FragColor=vec4(pal(t.r),a); }`;
// 動く物（2026-12-01、東京の5か所）：バス・車・ペンギンなど。絵は Codex の別の絵（sp_<名前>.png）。uFrames＝横に並んだコマの数
//   clip：景色の B＝64 のマスの中だけに見える（uOrig＝絵の左上が来る景色のマス、uScl＝大きさ）
const MOVER = `uniform sampler2D tMask; uniform vec2 uOrig,uMaskSize,uMaskOff; uniform float uScl,uClip,uFlip,uFrames,uFrame;
  void main(){ vec2 px=floor(vUv*uSize); px.y=uSize.y-1.-px.y; vec2 s=px; if(uFlip>.5) s.x=uSize.x-1.-s.x;
  vec4 t=texture2D(tIdx,(vec2(s.x+uFrame*uSize.x,s.y)+.5)/vec2(uSize.x*uFrames,uSize.y)*vec2(1.,-1.)+vec2(0.,1.)); if(t.a<.5) discard;
  if(uClip>.5){ vec2 g=floor(uOrig+(vUv*vec2(1.,-1.)+vec2(0.,1.))*uSize*uScl)-uMaskOff; vec4 m=texture2D(tMask,(g+.5)/uMaskSize*vec2(1.,-1.)+vec2(0.,1.)); float mb=m.b*255.; if((abs(mb-64.)>2. && !(uClip>1.5 && abs(mb-128.)<2.)) || m.a<.5) discard; }   // clip:'water'（uClip＝2）：水の印（B＝128）の上にも見える（2026-12-05 千葉の船）
  gl_FragColor=vec4(pal(t.r),1.); }`;
// 夜の飛行機の灯り：白いせん光と赤い灯り（2ドット）
const PLANE = `void main(){ float x=floor(vUv.x*uSize.x); float b=mod(uF,12.); if(x<.5){ if(b>1.) discard; gl_FragColor=vec4(1.,1.,.95,1.); } else { if(mod(uF,18.)>9.) discard; gl_FragColor=vec4(1.,.25,.2,1.); } }`;

// cfg：{ base, ground（キャラの地面：look.js の charaPlace）, gulls（カモメの高さの列。なければ出さない）, boat（船が通るなら true）,
//        boatDir（舟の向きを決める：1＝右へ、-1＝左へ）, boatDay（true なら夜・雨・雪の日は舟を出さない）,
//        steam（湯気を出す場所 [[x,y],...]）, smoke（お線香のけむりを出す場所 [[x,y],...]）, fume（火山の噴気 [[x,y],...]）, bubbles（水そうの泡 [左, 右, 左の上の行, 右の上の行, 下の行]）, par（層ごとのずれの大きさ [空,景色,キャラ]）,
//        movers（動く物の列 [{ sprites:[名前...], from:[x,y], to:[x,y]（足もと＝下のまん中。景色のマス）, s:[はじめの大きさ,おわりの大きさ], dur:通るコマ数, gap:次が出るまでのコマ数, t0:ずらし,
//                   persp:true（遠近。from＝手前、to＝奥）, toward:true（奥から手前へ）, bob:true（車体が小さくゆれる）, go:true（信号が車の青のときだけ走りだす）, clip:true（B＝64 のマスだけ。'water' なら水の B＝128 のマスにも見える）, day:true（夜・雨・雪は出ない）, once:true（通るあいだにコマを1回だけ進める。しぶき）, fr:1コマのコマ数（ふつう4）, seq:[コマ番号の並び]（馬が首を上げ下げする順）, z:層 }]）,
//        stars（晴れた夜に星がまたたく）, petals（花びら { seasons:[季節], cols:[色], n, x:[左,右], y }）, steamNight（湯気は夜だけ）, movers の pp:true（行って戻る。hold＝はしでとまるコマ数）, movers の spin（その場で回る。1回りのコマ数。風車の羽根）,
//        signal（信号 { cycle:1回りのコマ数, go:[車の青のはじめ,おわり] }）, sway（葉のゆれ）, swayAll（冬もゆれる）, clouds（雲がゆっくりゆれる）, planes（夜の飛行機の灯りの高さ [y0,y1]） }
// 夕焼けの日の景色の色づけ：夕日の色（明るい所はオレンジ、かげは少し紫）。鎌倉高校前（kamakura.js）は look.js の TIME.evening のまま
const EVENING = { mul: [1.1, .8, .6], add: [18, 6, 20], desat: .05 };
export async function buildDot(cfg) {
  const base = cfg.base;
  const D = await (await fetch(base + 'data.json')).json();
  const skyNames = [...new Set(Object.values(D.skies || {}))];
  const names = ['sky', 'scene', 'front', 'chara', ...skyNames];
  if (D.pal.main_night) names.push('scene_night', 'front_night');
  if (D.snowScene) names.push('scene_snow', 'front_snow');
  if (D.pal.main_nightw) names.push('scene_nightw', 'front_nightw');   // 冬の夜の絵（表参道のイルミネーションなど）
  if (D.sprites?.boat) names.push('boat');
  if (D.sprites?.gull) names.push('gulls');
  if (D.haze) names.push('haze');
  for (const n of Object.keys(D.ov || {})) names.push('ov_' + n);   // 季節の花の層（生駒高原の花畑）
  const MV = Object.keys(D.sprites || {}).filter(n => n !== 'boat' && n !== 'gull');
  for (const n of MV) names.push('sp_' + n);
  const tex = await loadTextures(base, names);
  const W = D.W, H = D.H, k = W / 360, P = cfg.par || [3, 9, 14];
  const scene = new THREE.Scene(); scene.userData = { W, H };
  const kinds = D.kinds || D.pal.main.map(kindOf);   // kinds：色番号ごとの種類を名所の側で決めたいとき（芝生など）

  const sky = makeLayer(scene, 0, `uniform float uStars; void main(){ vec2 px=floor(vUv*uSize); px.y=uSize.y-1.-px.y; if(hidden(px)) discard; vec2 s=px-uOff; vec4 t=smp(s); vec3 c=pal(t.r);
    if(uStars>.5 && lum(c)>.42){ float q=mod(hash(s)*90.+uF*.7,90.); if(q<5.) c=mix(c,vec3(1.),.6); else if(q<12.) c*=.55; }   // stars：星がまたたく（星空の名所の、晴れた夜だけ）
    gl_FragColor=vec4(c,1.); }`);
  sky.material.uniforms.uStars = { value: 0 }; sky.material.needsUpdate = true;
  const scn = makeLayer(scene, 1, FRAG);
  const front = makeLayer(scene, 3, FRAG);
  for (const m of [scn, front]) { Object.assign(m.material.uniforms, { tSky: { value: null }, tSkyPal: { value: null }, uRefl: { value: 0 }, uReflE: { value: 0 }, uGo: { value: 0 }, uSway: { value: 0 }, uLight: { value: 0 }, uHazeY: { value: cfg.hazeY || 0 }, uGlass: { value: 0 }, uSkyOff: { value: new THREE.Vector2() } }); m.material.needsUpdate = true; }
  let boat = null, BW = 0, BH = 0, boatWin = [];
  if (D.sprites?.boat) { [BW, BH] = D.sprites.boat; boat = makeLayer(scene, 2, SPRITE, BW, BH); boat.material.uniforms.tIdx.value = tex.boat;
    boatWin = D.pal.boat.map(([r, g, b]) => b > r + 30 && r * .3 + g * .59 + b * .11 > 130); }
  const gulls = D.sprites?.gull && cfg.gulls ? cfg.gulls.map(() => makeLayer(scene, .5, GULL, ...D.sprites.gull)) : [];
  for (const g of gulls) g.material.uniforms.tIdx.value = tex.gulls;
  const [GW] = D.sprites?.gull || [0];
  const movers = (cfg.movers || []).map(m => ({ ...m, meshes: m.sprites.map(n => { const [w, h, fr = 1] = D.sprites[n], me = makeLayer(scene, m.z ?? 2, MOVER, w, h), u = me.material.uniforms;
    Object.assign(u, { tMask: { value: tex.scene }, uOrig: { value: new THREE.Vector2() }, uMaskSize: { value: new THREE.Vector2(W, H) }, uMaskOff: { value: new THREE.Vector2() }, uScl: { value: 1 }, uClip: { value: m.clip === 'water' ? 2 : m.clip ? 1 : 0 }, uFlip: { value: 0 }, uFrames: { value: fr }, uFrame: { value: 0 } });
    me.material.needsUpdate = true; u.tIdx.value = tex['sp_' + n]; me.visible = false; return me; }) }));
  const haze = D.haze && cfg.haze ? makeLayer(scene, 1.5, HAZE) : null;   // cfg.haze：{ times:[時間帯], seasons:[季節], per:濃さが1回りするコマ数, lo・hi:こさのはば, drift:横に流れる幅（マス）, dper }
  if (haze) { haze.material.uniforms.tIdx.value = tex.haze; haze.material.uniforms.uAmt = { value: 0 }; haze.material.needsUpdate = true; }
  const ovs = Object.keys(D.ov || {}).map(n => { const m = makeLayer(scene, 1.2, OVL); m.material.uniforms.tIdx.value = tex['ov_' + n]; m.userData.ov = n; return m; });   // D.ov：{ 名前: [季節...] }。その季節の昼・朝・夕方だけ重ねる
  const planes = cfg.planes ? [makeLayer(scene, .6, PLANE, 2, 1)] : [];
  const goAt = f => !cfg.signal || (f % cfg.signal.cycle >= cfg.signal.go[0] && f % cfg.signal.cycle < cfg.signal.go[1]);
  const ch = makeChara(scene, D.chara, 0x1a2a44, .35, D.charaFrames || 1, D.charaBlink || 0, D.charaPoseIds); ch.chara.material.uniforms.tIdx.value = tex.chara;
  ch.setLods(await charaLods(base, D, tex.chara));
  // キャラの絵：はじめはいまの見た目の分だけで組んで、ぜんぶ読めたら色の表を作り直す（2026-12-02 アンドロイド版：ぜんぶ読み終えるまで景色が出ず、ホームの背景がうす青のままだった）
  let CP = await loadParts().catch(() => null), lastSt = null;
  loadPartsFull().then(P => { CP = P; if (lastSt) self.apply(lastSt); }).catch(() => {});
  ch.onParts = () => { if (lastSt) self.apply(lastSt); };   // 見た目の絵を読み終えたら、組み直す（chara2.js の applyParts）
  const parts = makeParticles(scene, [Math.round(H * .74), H - 4]);

  function skyOf(st) {
    if (['cloudy', 'rain', 'snow'].includes(st.weather)) return 'overcast';
    if (st.time === 'day') return st.season === 'winter' ? 'winter' : 'day';
    return st.time;
  }

  const self = {
    scene, layers: [sky, scn], ch, drop: 0,
    apply(st) {
      if (cfg.indoor) st = { ...st, time: 'day', weather: 'clear', season: 'summer' };   // indoor：屋内の名所は、時間・天気・季節で見た目を変えない（豊洲のデジタルアートの館）
      lastSt = st;
      const gray = ['cloudy', 'rain', 'snow'].includes(st.weather);
      const t = (st.time === 'evening' && !gray ? EVENING : (gray ? TIME_GRAY : TIME)[st.time]) || TIME.day, w = WEATHER[st.weather] || WEATHER.clear, tw = both(t, w);
      // 景色：雪の日は雪の絵、夜は夜の絵（冬の夜の絵があれば冬はそちら）、それ以外は昼の絵（季節の色を差し替える）
      const v = st.weather === 'snow' && D.snowScene ? 'snow' : st.time === 'night' && D.pal.main_night ? (st.season === 'winter' && D.pal.main_nightw ? 'nightw' : 'night') : 'day';
      const pkey = { day: 'main', night: 'main_night', nightw: 'main_nightw', snow: 'main_snow' }[v];
      scn.material.uniforms.tIdx.value = tex[v === 'day' ? 'scene' : 'scene_' + v];
      front.material.uniforms.tIdx.value = tex[v === 'day' ? 'front' : 'front_' + v];
      const g = v === 'night' || v === 'nightw' ? (gray ? both({ mul: [.85, .86, .92], add: [0, 0, 0], desat: .25 }, w) : w) : v === 'snow' ? both(t, WEATHER.cloudy) : tw;
      // 季節の色：昼の絵は kinds、夜・雪の絵は kinds_night・kinds_snow（花だけ。make_place.py が昼の絵の同じ場所から決める）
      const kv = v === 'day' ? kinds : v === 'nightw' ? null : D['kinds_' + v], pv = D.pal[pkey];
      const lum3 = c => c[0] * .3 + c[1] * .59 + c[2] * .11;
      const seasonV = c => { const k = kv[pv.indexOf(c)]; if (!k) return c; const d = season(c, k, st.season); if (v === 'day' || d === c) return d; const r = lum3(c) / Math.max(1, lum3(d)) * .6; return d.map(x => Math.min(255, x * r)); };   // 夜・雪：咲かない季節の花は、元の絵より少し暗い枯れ色に
      const sc = c => tint(kv ? seasonV(c) : c, g);
      setPal(scn, palTex(D.pal[pkey], sc)); setPal(front, palTex(D.pal[pkey], sc));
      // 空
      const sn = skyOf(st), sname = D.skies?.[sn];
      sky.material.uniforms.tIdx.value = sname ? tex[sname] : tex.sky;
      const own = sname && sn !== 'overcast';
      setPal(sky, palTex(sname ? D.pal[sname] : D.pal.main, c => tint(c, own ? w : tw)));
      // 海に空を映すのは、昼の絵・雪の絵で空を差し替えたとき（夜の絵は海の明かりがもう描かれている）
      for (const m of [scn, front]) { m.material.uniforms.tSky.value = sky.material.uniforms.tIdx.value; m.material.uniforms.tSkyPal.value = sky.material.uniforms.tPal.value; const eve = sn === 'evening' && v === 'day' ? D.WATER_EVE || D.WATER || 0 : 0;   // 夕焼けの日は、水に夕焼けを映す（WATER_EVE：夕焼けだけ映す名所）
        m.material.uniforms.uReflE.value = eve; m.material.uniforms.uRefl.value = !eve && sname && v !== 'night' && v !== 'nightw' && D.WATER ? D.WATER : 0; }
      const night = st.time === 'night' ? 1 : st.time === 'evening' ? .5 : 0;
      for (const m of [scn, front]) {
        m.material.uniforms.uNight.value = night;
        m.material.uniforms.uStretch.value = st.weather === 'clear' ? 1 : 0;
        m.material.uniforms.uWet.value = st.weather === 'rain' ? 1 : 0;
      }
      if (boat) setPal(boat, palTex(D.pal.boat, c => { const i = D.pal.boat.indexOf(c); return night && boatWin[i] ? mix(c, [255, 222, 150], night > .75 ? .85 : .45) : tint(c, tw); }));
      for (const gl of gulls) setPal(gl, palTex(D.pal.gull, c => tint(c, tw)));
      self.noBoat = st.time === 'night' || ['rain', 'snow'].includes(st.weather);
      self.gullN = st.time === 'night' || ['rain', 'snow'].includes(st.weather) ? 0 : st.weather === 'cloudy' || st.season === 'winter' ? 1 : st.season === 'summer' ? 3 : 2;
      self.leaves = st.season === 'autumn' && st.weather !== 'snow' && cfg.leaves;
      self.steam = cfg.steam && st.weather !== 'rain' && (!cfg.steamNight || st.time === 'night') ? cfg.steam : null;   // steamNight：夜だけ（中洲の屋台は夜だけ出る）
      self.petals = cfg.petals && cfg.petals.seasons.includes(st.season) && !['rain', 'snow'].includes(st.weather) ? cfg.petals : null;   // petals：花の咲く季節だけ、花びらが舞う
      self.smoke = cfg.smoke && st.weather !== 'rain' ? cfg.smoke : null;
      self.fume = cfg.fume && st.weather !== 'rain' ? cfg.fume : null;
      self.bubbles = cfg.bubbles || null;
      for (const m of ovs) { m.visible = D.ov[m.userData.ov].includes(st.season) && v === 'day'; if (m.visible) setPal(m, palTex(D.pal['ov_' + m.userData.ov], sc)); }
      if (haze) { const h = cfg.haze; self.hazeOn = (!h.times || h.times.includes(st.time)) && (!h.seasons || h.seasons.includes(st.season)) && st.weather !== 'rain' && st.weather !== 'snow'; haze.visible = self.hazeOn; setPal(haze, palTex(D.pal.haze, c => tint(c, tw))); }
      for (const m of movers) m.meshes.forEach((me, i) => setPal(me, palTex(D.pal['sp_' + m.sprites[i]], c => tint(c, tw))));
      for (const m of [scn, front]) m.material.uniforms.uSway.value = cfg.sway && (cfg.swayAll || st.season !== 'winter') && st.weather !== 'snow' && v === 'day' ? 1 : 0;   // swayAll：一年じゅう葉のある木（ヤシ・松）は冬もゆれる
      for (const m of [scn, front]) m.material.uniforms.uGlass.value = v === 'day' || v === 'snow' ? 1 : 0;
      for (const m of [scn, front]) m.material.uniforms.uLight.value = cfg.light && st.time === 'evening' && st.weather === 'clear' && v === 'day' && cfg.light.includes(st.season) ? 1 : 0;   // light：光の道の季節
      sky.material.uniforms.uStars.value = cfg.stars && st.time === 'night' && st.weather === 'clear' ? 1 : 0;
      self.season = st.season; self.night = night; self.planeOK = st.weather !== 'rain' && st.weather !== 'snow';
      // キャラ：その見た目の絵と色の表（chara2.js）。色の表に、時間帯・天気の色づけをかける
      setPal(ch.chara, palTex((CP && applyParts(CP, ch, st)) || D.pal.chara, c => gradeChara(c, st)));
    },
    frame(par, f, newF, rm, st) {
      if (cfg.indoor) st = { ...st, time: 'day', weather: 'clear', season: 'summer' };
      const off = v => Math.round(-par * v * k);
      const drift = cfg.clouds && !rm ? Math.round(Math.sin(f / 420) * 4) : 0;   // 雲：ゆっくり左右にゆれる
      sky.material.uniforms.uOff.value.set(off(P[0]) + drift, 0); scn.material.uniforms.uOff.value.set(off(P[1]), 0); front.material.uniforms.uOff.value.set(off(P[1]), 0);
      scn.material.uniforms.uSkyOff.value.set(off(P[0]), 0); front.material.uniforms.uSkyOff.value.set(off(P[0]), 0);
      front.material.uniforms.uReveal.value = scn.material.uniforms.uReveal.value;
      // 船：30秒に1回、ゆっくり横切る（向きは1回ごとに入れかわる）
      if (boat) {
        const cyc = Math.floor(f / 360), ph = f % 360, run = 240, dir = cfg.boatDir || (cyc % 2 ? -1 : 1);   // boatDir：いつも同じ向きに進む舟（川下り）
        if (!rm && ph < run && !(cfg.boatDay && self.noBoat)) {   // boatDay：夜・雨・雪の日は出ない舟
          const p = ph / run, x = dir > 0 ? -BW / 2 + p * (W + BW) : W + BW / 2 - p * (W + BW);
          boat.visible = true; boat.position.set(Math.round(x) - off(P[1]), H - (D.boatY - BH / 2) + ((f >> 3) & 1), 2); boat.material.uniforms.uWet.value = dir > 0 ? 0 : 1;
        } else boat.visible = false;
      }
      gulls.forEach((g, i) => {
        const per = [420, 560, 700][i % 3], len = [300, 360, 420][i % 3], q = (f + i * 170) % per;
        if (rm || i >= self.gullN || q >= len) { g.visible = false; return; }
        const p = q / len, right = i !== 1, x = right ? -GW + p * (W + GW * 2) : W + GW - p * (W + GW * 2);
        g.visible = true; g.position.set(Math.round(x) - off(P[0]), H - (cfg.gulls[i] + Math.round(Math.sin(f / 9 + i) * 3)), .5);
        g.material.uniforms.uWet.value = right ? 0 : 1;
        g.material.uniforms.uOff.value.set(Math.floor(f / 3 + i) % 8 < 6 ? Math.floor(f / 3 + i) % 2 : 1, 0);
      });
      for (const m of ovs) m.material.uniforms.uOff.value.set(off(P[1]), 0);
      if (haze && self.hazeOn) { const h = cfg.haze, ph = rm ? 1 : Math.sin(f / (h.per || 240) * 6.2832); haze.material.uniforms.uAmt.value = (h.lo ?? .45) + ((h.hi ?? 1) - (h.lo ?? .45)) * (ph * .5 + .5);
        haze.material.uniforms.uOff.value.set(off(P[1]) + (h.drift && !rm ? Math.round(Math.sin(f / (h.dper || 600) * 6.2832) * h.drift) : 0), 0); haze.material.uniforms.uF.value = rm ? 0 : f; }
      // 信号と、道や線にそって動く物
      const go = !rm && goAt(f) ? 1 : 0; scn.material.uniforms.uGo.value = front.material.uniforms.uGo.value = cfg.signal ? go : 0;
      for (const m of movers) {
        for (const me of m.meshes) me.visible = false;
        if ((rm && !m.spin) || (m.day && self.noBoat) || (m.seasons && !m.seasons.includes(self.season))) continue;   // spin（風車の羽根）は動きを止める設定でも止まった形で出す   // seasons：その季節だけ出る（父島のクジラは冬と春）
        const T = f + (m.t0 || 0), k = Math.floor(T / m.gap), t = T % m.gap;
        if (t >= m.dur || (m.go && !goAt(f - t))) continue;
        const i = Math.floor(Math.abs(Math.sin(k * 12.9898 + (m.t0 || 0)) * 43758.5453)) % m.sprites.length, me = m.meshes[i], [w, h] = D.sprites[m.sprites[i]];
        let p = t / m.dur; if (m.pp) { const hd = (m.hold || 0) / m.dur, mv = (1 - 2 * hd) / 2, q = p < hd ? 0 : p < hd + mv ? (p - hd) / mv : p < 2 * hd + mv ? 1 : 1 - (p - 2 * hd - mv) / mv; p = Math.max(0, Math.min(1, q)); p = p * p * (3 - 2 * p); }   // pp：行って戻る（昇開橋の橋げた）
        let x = m.from[0] + (m.to[0] - m.from[0]) * p; let y = m.from[1] + (m.to[1] - m.from[1]) * p, sc = m.s ? m.s[0] + (m.s[1] - m.s[0]) * p : 1;
        if (m.persp) {   // 遠近：from＝手前（大きさ s[0]）、to＝奥（s[1]）。奥ほど小さく、ゆっくり動いて見える。toward＝奥から手前へ来る
          const u = m.toward ? 1 - p : p, [s0, s1] = m.s; sc = s0 / (1 + u * (s0 / s1 - 1)); const fr = (sc - s1) / (s0 - s1);
          x = m.to[0] + (m.from[0] - m.to[0]) * fr; y = m.to[1] + (m.from[1] - m.to[1]) * fr; }
        const sw = Math.max(1, Math.round(w * sc)), sh = Math.max(1, Math.round(h * sc)), left = Math.round(x - sw / 2) + off(P[1]), top = Math.round(y - sh) + (m.bob ? ((f >> 2) & 1) : 0);
        me.visible = true; me.scale.set(sw / w, sh / h, 1); me.position.set(left + sw / 2, H - top - sh / 2, m.z ?? 2); me.rotation.z = m.spin && !rm ? -6.2832 * (f % m.spin) / m.spin : 0;   // spin：その場で回る（風車の羽根。spin＝1回りのコマ数）
        const u = me.material.uniforms; u.uOrig.value.set(left, top); u.uScl.value = sw / w; u.uMaskOff.value.set(off(P[1]), 0);
        u.uFlip.value = !m.persp && m.to[0] < m.from[0] ? 1 : 0; u.uFrame.value = u.uFrames.value > 1 ? (m.once ? Math.min(u.uFrames.value - 1, Math.floor(t / m.dur * u.uFrames.value)) : (m.seq ? m.seq[Math.floor(f / (m.fr || 4)) % m.seq.length] : Math.floor(f / (m.fr || 4)) % u.uFrames.value)) : 0;   // once：1回だけコマを進める（波のしぶき）
      }
      for (const [i, pl] of planes.entries()) {   // 夜の飛行機：40秒に1回、右から左へゆっくり
        const per = 480, q = (f + i * 240) % per, len = 360;
        if (rm || self.night < .25 || !self.planeOK || q >= len) { pl.visible = false; continue; }
        const [y0, y1] = cfg.planes, p = q / len; pl.visible = true; pl.position.set(Math.round(W + 4 - p * (W + 8)) + 1 + off(P[0]), H - Math.round(y0 + (y1 - y0) * p), .6); pl.material.uniforms.uF.value = f;
      }
      const cp = charaPlace(st, W, H, cfg.ground), cx = W / 2 + off(P[2]) + cp.dx;
      ch.setPose(self.forcePose ?? st.photo?.pose ?? 0, f, rm);   // 到着の演出では forcePose（喜び）が優先
      placeChara(ch, cx, cp.feet, cp.s, H, self.drop, cp.r, st);
      ch.chara.material.uniforms.uOff.value.set(0, rm ? 0 : (Math.floor(f / 9) & 1));
      if (newF) {
        scn.material.uniforms.uF.value = front.material.uniforms.uF.value = sky.material.uniforms.uF.value = rm ? 0 : f;
        parts.draw(f, st.weather, { behind: ch.kasa, leaves: self.leaves && !rm, steam: !rm && self.steam, smoke: !rm && self.smoke, smokeCol: cfg.smokeCol, fume: !rm && self.fume, bubbles: !rm && self.bubbles, petals: !rm && self.petals });
      }
    },
  };
  return self;
}
