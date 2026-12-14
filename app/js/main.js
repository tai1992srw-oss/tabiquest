// 画面の切り替えと、一覧・設定の画面
import { PLACES, placeById, CATEGORIES, PLAIN_BG } from './places.js';
import { settings, saveSettings, book, mode, arrive, cardsOf, visited, exportBook, importBook, persist, onSaveFail, DEBUG } from './store.js';
import { engine, snapshot, clearSnaps } from './card.js';
import { locate, here, statusOf, fmtDist, current, isStale, STALE_MS } from './geo.js';
import { conditionsAt, renderTime, timeOfDay } from './conditions.js';
import { esc, img, toast, fmtDate, prefCity, icon } from './ui.js';
import { playArrival } from './arrival.js';
import { renderZukan, renderPlace, openViewer } from './zukan.js';
import { renderDebug } from './debug.js';
import { renderMihon } from './mihon.js';
import { renderMap } from './map.js';
import { renderGoals, checkGoals, goalList } from './goals.js';
import { renderTimeline } from './calendar.js';
import { renderHome } from './home.js';
import { PERSONAS, charaPersona, setCharaPersona, loadSerifu, pick } from './serifu.js';
import * as photo from './scenes/photo.js';

export const VERSION = '0.10.643';
// 記録（カード・撮影・お店・ポイント）を端末に保存できなかったときの知らせ（2026-12-14 くりた「保存のあやうい所」。前は、だまって失敗していた）
const SAVE_FAIL = '保存できませんでした。スマホの中の置き場所が いっぱいのようです。設定の「ファイルに書き出す」で、記録を残してください';
onSaveFail(() => toast(SAVE_FAIL, 6000));
// 名所の絵は、出すときに読む（2026-12-02 アンドロイド版：はじめに98この scenes をぜんぶ読んで、起動が遅かった）
engine.register('minatomirai', () => import('./scenes/minatomirai.js').then(m => m.build()));
engine.register('chukagai', () => import('./scenes/chukagai.js').then(m => m.build()));
engine.register('tokyotower', () => import('./scenes/tokyotower.js').then(m => m.build()));
engine.register('mitsumine', () => import('./scenes/mitsumine.js').then(m => m.build()));
engine.register('chichibu', () => import('./scenes/chichibu.js').then(m => m.build()));
engine.register('hodosan', () => import('./scenes/hodosan.js').then(m => m.build()));
engine.register('nagatoro', () => import('./scenes/nagatoro.js').then(m => m.build()));
engine.register('hitsujiyama', () => import('./scenes/hitsujiyama.js').then(m => m.build()));
engine.register('akarenga', () => import('./scenes/akarenga.js').then(m => m.build()));
engine.register('yamashita', () => import('./scenes/yamashita.js').then(m => m.build()));
engine.register('osanbashi', () => import('./scenes/osanbashi.js').then(m => m.build()));
engine.register('sankeien', () => import('./scenes/sankeien.js').then(m => m.build()));
engine.register('shomyoji', () => import('./scenes/shomyoji.js').then(m => m.build()));
engine.register('tsurugaoka', () => import('./scenes/tsurugaoka.js').then(m => m.build()));
engine.register('daibutsu', () => import('./scenes/daibutsu.js').then(m => m.build()));
engine.register('hasedera', () => import('./scenes/hasedera.js').then(m => m.build()));
engine.register('kenchoji', () => import('./scenes/kenchoji.js').then(m => m.build()));
engine.register('engakuji', () => import('./scenes/engakuji.js').then(m => m.build()));
engine.register('hokokuji', () => import('./scenes/hokokuji.js').then(m => m.build()));
engine.register('enoshima', () => import('./scenes/enoshima.js').then(m => m.build()));
engine.register('jogashima', () => import('./scenes/jogashima.js').then(m => m.build()));
engine.register('sarushima', () => import('./scenes/sarushima.js').then(m => m.build()));
engine.register('odawarajo', () => import('./scenes/odawarajo.js').then(m => m.build()));
engine.register('hakonejinja', () => import('./scenes/hakonejinja.js').then(m => m.build()));
engine.register('owakudani', () => import('./scenes/owakudani.js').then(m => m.build()));
engine.register('ashinoko', () => import('./scenes/ashinoko.js').then(m => m.build()));
engine.register('oyama', () => import('./scenes/oyama.js').then(m => m.build()));
engine.register('kawasakidaishi', () => import('./scenes/kawasakidaishi.js').then(m => m.build()));
engine.register('sugamo', () => import('./scenes/sugamo.js').then(m => m.build()));
engine.register('sunshineaq', () => import('./scenes/sunshineaq.js').then(m => m.build()));
engine.register('shibuyasky', () => import('./scenes/shibuyasky.js').then(m => m.build()));
engine.register('omotesando', () => import('./scenes/omotesando.js').then(m => m.build()));
engine.register('scramble', () => import('./scenes/scramble.js').then(m => m.build()));
engine.register('aoshima', () => import('./scenes/aoshima.js').then(m => m.build()));
engine.register('horikiri', () => import('./scenes/horikiri.js').then(m => m.build()));
engine.register('nishitachi', () => import('./scenes/nishitachi.js').then(m => m.build()));
engine.register('omijinja', () => import('./scenes/omijinja.js').then(m => m.build()));
engine.register('umagase', () => import('./scenes/umagase.js').then(m => m.build()));
engine.register('takachiho', () => import('./scenes/takachiho.js').then(m => m.build()));
engine.register('amanoiwato', () => import('./scenes/amanoiwato.js').then(m => m.build()));
engine.register('obi', () => import('./scenes/obi.js').then(m => m.build()));
engine.register('udo', () => import('./scenes/udo.js').then(m => m.build()));
engine.register('saitobaru', () => import('./scenes/saitobaru.js').then(m => m.build()));
engine.register('takachihojinja', () => import('./scenes/takachihojinja.js').then(m => m.build()));
engine.register('kunimigaoka', () => import('./scenes/kunimigaoka.js').then(m => m.build()));
engine.register('miyazakijingu', () => import('./scenes/miyazakijingu.js').then(m => m.build()));
engine.register('sunmesse', () => import('./scenes/sunmesse.js').then(m => m.build()));
engine.register('toimisaki', () => import('./scenes/toimisaki.js').then(m => m.build()));
engine.register('aya', () => import('./scenes/aya.js').then(m => m.build()));
engine.register('ebino', () => import('./scenes/ebino.js').then(m => m.build()));
engine.register('heiwadai', () => import('./scenes/heiwadai.js').then(m => m.build()));
engine.register('aburatsu', () => import('./scenes/aburatsu.js').then(m => m.build()));
engine.register('tsurutomi', () => import('./scenes/tsurutomi.js').then(m => m.build()));
engine.register('ikoma', () => import('./scenes/ikoma.js').then(m => m.build()));
engine.register('dazaifu', () => import('./scenes/dazaifu.js').then(m => m.build()));
engine.register('mojiko', () => import('./scenes/mojiko.js').then(m => m.build()));
engine.register('nakasu', () => import('./scenes/nakasu.js').then(m => m.build()));
engine.register('fukuokatower', () => import('./scenes/fukuokatower.js').then(m => m.build()));
engine.register('fukuokajo', () => import('./scenes/fukuokajo.js').then(m => m.build()));
engine.register('nokonoshima', () => import('./scenes/nokonoshima.js').then(m => m.build()));
engine.register('shikanoshima', () => import('./scenes/shikanoshima.js').then(m => m.build()));
engine.register('uminonakamichi', () => import('./scenes/uminonakamichi.js').then(m => m.build()));
engine.register('miyajidake', () => import('./scenes/miyajidake.js').then(m => m.build()));
engine.register('yanagawa', () => import('./scenes/yanagawa.js').then(m => m.build()));
engine.register('kushida', () => import('./scenes/kushida.js').then(m => m.build()));
engine.register('ohori', () => import('./scenes/ohori.js').then(m => m.build()));
engine.register('munakata', () => import('./scenes/munakata.js').then(m => m.build()));
engine.register('kokura', () => import('./scenes/kokura.js').then(m => m.build()));
engine.register('tanga', () => import('./scenes/tanga.js').then(m => m.build()));
engine.register('sarakura', () => import('./scenes/sarakura.js').then(m => m.build()));
engine.register('kawachi', () => import('./scenes/kawachi.js').then(m => m.build()));
engine.register('akizuki', () => import('./scenes/akizuki.js').then(m => m.build()));
engine.register('harazuru', () => import('./scenes/harazuru.js').then(m => m.build()));
engine.register('kyuhaku', () => import('./scenes/kyuhaku.js').then(m => m.build()));
engine.register('kamado', () => import('./scenes/kamado.js').then(m => m.build()));
engine.register('futamigaura', () => import('./scenes/futamigaura.js').then(m => m.build()));
engine.register('hikosan', () => import('./scenes/hikosan.js').then(m => m.build()));
engine.register('mekari', () => import('./scenes/mekari.js').then(m => m.build()));
engine.register('canalcity', () => import('./scenes/canalcity.js').then(m => m.build()));
engine.register('yame', () => import('./scenes/yame.js').then(m => m.build()));
engine.register('narita', () => import('./scenes/narita.js').then(m => m.build()));
engine.register('miyanohara', () => import('./scenes/miyanohara.js').then(m => m.build()));
engine.register('hiraodai', () => import('./scenes/hiraodai.js').then(m => m.build()));
engine.register('yanagibashi', () => import('./scenes/yanagibashi.js').then(m => m.build()));
engine.register('nanzoin', () => import('./scenes/nanzoin.js').then(m => m.build()));
engine.register('ukiha', () => import('./scenes/ukiha.js').then(m => m.build()));
engine.register('shokaikyo', () => import('./scenes/shokaikyo.js').then(m => m.build()));
engine.register('hakozaki', () => import('./scenes/hakozaki.js').then(m => m.build()));
engine.register('shiraito', () => import('./scenes/shiraito.js').then(m => m.build()));
engine.register('keya', () => import('./scenes/keya.js').then(m => m.build()));
engine.register('kurogi', () => import('./scenes/kurogi.js').then(m => m.build()));
engine.register('koishiwara', () => import('./scenes/koishiwara.js').then(m => m.build()));
engine.register('ainoshima', () => import('./scenes/ainoshima.js').then(m => m.build()));
engine.register('kanmontunnel', () => import('./scenes/kanmontunnel.js').then(m => m.build()));
engine.register('hoshino', () => import('./scenes/hoshino.js').then(m => m.build()));
engine.register('tsuzura', () => import('./scenes/tsuzura.js').then(m => m.build()));
engine.register('skytree', () => import('./scenes/skytree.js').then(m => m.build()));
engine.register('tokyostation', () => import('./scenes/tokyostation.js').then(m => m.build()));
engine.register('tsukiji', () => import('./scenes/tsukiji.js').then(m => m.build()));
engine.register('shinjukugyoen', () => import('./scenes/shinjukugyoen.js').then(m => m.build()));
engine.register('rainbow', () => import('./scenes/rainbow.js').then(m => m.build()));
engine.register('yushima', () => import('./scenes/yushima.js').then(m => m.build()));
engine.register('zojoji', () => import('./scenes/zojoji.js').then(m => m.build()));
engine.register('rikugien', () => import('./scenes/rikugien.js').then(m => m.build()));
engine.register('yanaka', () => import('./scenes/yanaka.js').then(m => m.build()));
engine.register('tocho', () => import('./scenes/tocho.js').then(m => m.build()));
engine.register('sensoji', () => import('./scenes/sensoji.js').then(m => m.build()));
engine.register('meijijingu', () => import('./scenes/meijijingu.js').then(m => m.build()));
engine.register('showakinen', () => import('./scenes/showakinen.js').then(m => m.build()));
engine.register('okutama', () => import('./scenes/okutama.js').then(m => m.build()));
engine.register('tohaku', () => import('./scenes/tohaku.js').then(m => m.build()));
engine.register('akiba', () => import('./scenes/akiba.js').then(m => m.build()));
engine.register('takeshita', () => import('./scenes/takeshita.js').then(m => m.build()));
engine.register('inokashira', () => import('./scenes/inokashira.js').then(m => m.build()));
engine.register('hamarikyu', () => import('./scenes/hamarikyu.js').then(m => m.build()));
engine.register('ueno', () => import('./scenes/ueno.js').then(m => m.build()));
engine.register('shibamata', () => import('./scenes/shibamata.js').then(m => m.build()));
engine.register('nezu', () => import('./scenes/nezu.js').then(m => m.build()));
engine.register('odaiba', () => import('./scenes/odaiba.js').then(m => m.build()));
engine.register('toyosu', () => import('./scenes/toyosu.js').then(m => m.build()));
engine.register('kokyo', () => import('./scenes/kokyo.js').then(m => m.build()));
engine.register('takao', () => import('./scenes/takao.js').then(m => m.build()));
engine.register('mihara', () => import('./scenes/mihara.js').then(m => m.build()));
engine.register('jindaiji', () => import('./scenes/jindaiji.js').then(m => m.build()));
engine.register('mitake', () => import('./scenes/mitake.js').then(m => m.build()));
engine.register('shimokita', () => import('./scenes/shimokita.js').then(m => m.build()));
engine.register('bonustrack', () => import('./scenes/bonustrack.js').then(m => m.build()));
engine.register('toeianime', () => import('./scenes/toeianime.js').then(m => m.build()));
engine.register('warner', () => import('./scenes/warner.js').then(m => m.build()));
engine.register('shakujii', () => import('./scenes/shakujii.js').then(m => m.build()));
engine.register('makino', () => import('./scenes/makino.js').then(m => m.build()));
engine.register('chidorigafuchi', () => import('./scenes/chidorigafuchi.js').then(m => m.build()));
engine.register('ginza', () => import('./scenes/ginza.js').then(m => m.build()));
engine.register('kokugikan', () => import('./scenes/kokugikan.js').then(m => m.build()));
engine.register('kabukiza', () => import('./scenes/kabukiza.js').then(m => m.build()));
engine.register('tokyodome', () => import('./scenes/tokyodome.js').then(m => m.build()));
engine.register('nihonbashi', () => import('./scenes/nihonbashi.js').then(m => m.build()));
engine.register('kandamyojin', () => import('./scenes/kandamyojin.js').then(m => m.build()));
engine.register('yasukuni', () => import('./scenes/yasukuni.js').then(m => m.build()));
engine.register('roppongi', () => import('./scenes/roppongi.js').then(m => m.build()));
engine.register('bigsight', () => import('./scenes/bigsight.js').then(m => m.build()));
engine.register('kasai', () => import('./scenes/kasai.js').then(m => m.build()));
engine.register('omoide', () => import('./scenes/omoide.js').then(m => m.build()));
engine.register('nakanobw', () => import('./scenes/nakanobw.js').then(m => m.build()));
engine.register('gotokuji', () => import('./scenes/gotokuji.js').then(m => m.build()));
engine.register('koishikawa', () => import('./scenes/koishikawa.js').then(m => m.build()));
engine.register('kiyosumi', () => import('./scenes/kiyosumi.js').then(m => m.build()));
engine.register('todoroki', () => import('./scenes/todoroki.js').then(m => m.build()));
engine.register('tsukishima', () => import('./scenes/tsukishima.js').then(m => m.build()));
engine.register('hanayashiki', () => import('./scenes/hanayashiki.js').then(m => m.build()));
engine.register('takahata', () => import('./scenes/takahata.js').then(m => m.build()));
engine.register('hachijo', () => import('./scenes/hachijo.js').then(m => m.build()));
engine.register('chichijima', () => import('./scenes/chichijima.js').then(m => m.build()));
engine.register('puro', () => import('./scenes/puro.js').then(m => m.build()));
engine.register('ghibli', () => import('./scenes/ghibli.js').then(m => m.build()));
engine.register('teamlab', () => import('./scenes/teamlab.js').then(m => m.build()));
engine.register('tokinokane', () => import('./scenes/tokinokane.js').then(m => m.build()));
engine.register('kashiya', () => import('./scenes/kashiya.js').then(m => m.build()));
engine.register('kitain', () => import('./scenes/kitain.js').then(m => m.build()));
engine.register('kawagoehikawa', () => import('./scenes/kawagoehikawa.js').then(m => m.build()));
engine.register('honmaru', () => import('./scenes/honmaru.js').then(m => m.build()));
engine.register('omiyahikawa', () => import('./scenes/omiyahikawa.js').then(m => m.build()));
engine.register('omiyapark', () => import('./scenes/omiyapark.js').then(m => m.build()));
engine.register('tetsudo', () => import('./scenes/tetsudo.js').then(m => m.build()));
engine.register('bonsai', () => import('./scenes/bonsai.js').then(m => m.build()));
engine.register('tsuki', () => import('./scenes/tsuki.js').then(m => m.build()));
engine.register('gaikaku', () => import('./scenes/gaikaku.js').then(m => m.build()));
engine.register('yoshimi', () => import('./scenes/yoshimi.js').then(m => m.build()));
engine.register('sakitama', () => import('./scenes/sakitama.js').then(m => m.build()));
engine.register('oshi', () => import('./scenes/oshi.js').then(m => m.build()));
engine.register('kodaihasu', () => import('./scenes/kodaihasu.js').then(m => m.build()));
engine.register('shinrin', () => import('./scenes/shinrin.js').then(m => m.build()));
engine.register('kinchakuda', () => import('./scenes/kinchakuda.js').then(m => m.build()));
engine.register('koma', () => import('./scenes/koma.js').then(m => m.build()));
engine.register('kokuu', () => import('./scenes/kokuu.js').then(m => m.build()));
engine.register('kadokawa', () => import('./scenes/kadokawa.js').then(m => m.build()));
engine.register('tobuzoo', () => import('./scenes/tobuzoo.js').then(m => m.build()));
engine.register('gongendo', () => import('./scenes/gongendo.js').then(m => m.build()));
engine.register('seibuen', () => import('./scenes/seibuen.js').then(m => m.build()));
engine.register('sokamatsubara', () => import('./scenes/sokamatsubara.js').then(m => m.build()));
engine.register('menuma', () => import('./scenes/menuma.js').then(m => m.build()));
engine.register('ushijima', () => import('./scenes/ushijima.js').then(m => m.build()));
engine.register('ashigakubo', () => import('./scenes/ashigakubo.js').then(m => m.build()));
engine.register('minoyama', () => import('./scenes/minoyama.js').then(m => m.build()));
engine.register('hokuou', () => import('./scenes/hokuou.js').then(m => m.build()));
engine.register('shibusawa', () => import('./scenes/shibusawa.js').then(m => m.build()));
engine.register('ranzan', () => import('./scenes/ranzan.js').then(m => m.build()));
engine.register('nakatsu', () => import('./scenes/nakatsu.js').then(m => m.build()));
engine.register('konosu', () => import('./scenes/konosu.js').then(m => m.build()));
engine.register('sayamako', () => import('./scenes/sayamako.js').then(m => m.build()));
engine.register('arena', () => import('./scenes/arena.js').then(m => m.build()));
engine.register('dome', () => import('./scenes/dome.js').then(m => m.build()));
engine.register('naritasan', () => import('./scenes/naritasan.js').then(m => m.build()));
engine.register('inubo', () => import('./scenes/inubo.js').then(m => m.build()));
engine.register('sawara', () => import('./scenes/sawara.js').then(m => m.build()));
engine.register('awamata', () => import('./scenes/awamata.js').then(m => m.build()));
engine.register('katori', () => import('./scenes/katori.js').then(m => m.build()));
engine.register('kamogawasw', () => import('./scenes/kamogawasw.js').then(m => m.build()));
engine.register('senmaida', () => import('./scenes/senmaida.js').then(m => m.build()));
engine.register('motherfarm', () => import('./scenes/motherfarm.js').then(m => m.build()));
engine.register('futtsu', () => import('./scenes/futtsu.js').then(m => m.build()));
engine.register('germanvil', () => import('./scenes/germanvil.js').then(m => m.build()));
engine.register('umihotaru', () => import('./scenes/umihotaru.js').then(m => m.build()));
engine.register('kujukuri', () => import('./scenes/kujukuri.js').then(m => m.build()));
engine.register('nomizo', () => import('./scenes/nomizo.js').then(m => m.build()));
engine.register('tateyamajo', () => import('./scenes/tateyamajo.js').then(m => m.build()));
engine.register('nojima', () => import('./scenes/nojima.js').then(m => m.build()));
engine.register('katsuura', () => import('./scenes/katsuura.js').then(m => m.build()));
engine.register('hota', () => import('./scenes/hota.js').then(m => m.build()));
engine.register('otaki', () => import('./scenes/otaki.js').then(m => m.build()));
engine.register('byobu', () => import('./scenes/byobu.js').then(m => m.build()));
engine.register('choshiko', () => import('./scenes/choshiko.js').then(m => m.build()));
engine.register('naritaair', () => import('./scenes/naritaair.js').then(m => m.build()));
engine.register('bosonomura', () => import('./scenes/bosonomura.js').then(m => m.build()));
engine.register('rekimin', () => import('./scenes/rekimin.js').then(m => m.build()));
engine.register('sakurafusha', () => import('./scenes/sakurafusha.js').then(m => m.build()));
engine.register('chibaport', () => import('./scenes/chibaport.js').then(m => m.build()));
engine.register('andersen', () => import('./scenes/andersen.js').then(m => m.build()));
engine.register('hokekyoji', () => import('./scenes/hokekyoji.js').then(m => m.build()));
engine.register('nokogiri', () => import('./scenes/nokogiri.js').then(m => m.build()));
engine.register('egawa', () => import('./scenes/egawa.js').then(m => m.build()));
engine.register('haraoka', () => import('./scenes/haraoka.js').then(m => m.build()));
engine.register('choden', () => import('./scenes/choden.js').then(m => m.build()));
engine.register('kameyama', () => import('./scenes/kameyama.js').then(m => m.build()));
engine.register('tainoura', () => import('./scenes/tainoura.js').then(m => m.build()));
engine.register('gakekannon', () => import('./scenes/gakekannon.js').then(m => m.build()));
engine.register('ayame', () => import('./scenes/ayame.js').then(m => m.build()));
engine.register('kominato', () => import('./scenes/kominato.js').then(m => m.build()));
engine.register('inage', () => import('./scenes/inage.js').then(m => m.build()));
engine.register('tanjoji', () => import('./scenes/tanjoji.js').then(m => m.build()));
engine.register('maihama', () => import('./scenes/maihama.js').then(m => m.build()));
engine.register('toronzaka', () => import('./scenes/toronzaka.js').then(m => m.build()));
engine.register('wankannon', () => import('./scenes/wankannon.js').then(m => m.build()));
engine.register('mzairport', () => import('./scenes/mzairport.js').then(m => m.build()));
engine.register('seiunkyo', () => import('./scenes/seiunkyo.js').then(m => m.build()));
engine.register('kokuraeki', () => import('./scenes/kokuraeki.js').then(m => m.build()));
engine.register('iseyama', () => import('./scenes/iseyama.js').then(m => m.build()));
engine.register('nogeyama', () => import('./scenes/nogeyama.js').then(m => m.build()));
engine.register('yumoto', () => import('./scenes/yumoto.js').then(m => m.build()));
engine.register('hakkeijima', () => import('./scenes/hakkeijima.js').then(m => m.build()));
engine.register('miyagase', () => import('./scenes/miyagase.js').then(m => m.build()));
engine.register('samukawa', () => import('./scenes/samukawa.js').then(m => m.build()));
engine.register('yugawara', () => import('./scenes/yugawara.js').then(m => m.build()));
engine.register('ramen', () => import('./scenes/ramen.js').then(m => m.build()));
engine.register('cupnoodle', () => import('./scenes/cupnoodle.js').then(m => m.build()));
engine.register('minatonomieru', () => import('./scenes/minatonomieru.js').then(m => m.build()));
engine.register('kamonyama', () => import('./scenes/kamonyama.js').then(m => m.build()));
engine.register('yokohamabashi', () => import('./scenes/yokohamabashi.js').then(m => m.build()));
engine.register('rokkakubashi', () => import('./scenes/rokkakubashi.js').then(m => m.build()));
engine.register('gumyoji', () => import('./scenes/gumyoji.js').then(m => m.build()));
engine.register('morooka', () => import('./scenes/morooka.js').then(m => m.build()));
engine.register('honmoku', () => import('./scenes/honmoku.js').then(m => m.build()));
engine.register('kofukuji', () => import('./scenes/kofukuji.js').then(m => m.build()));
engine.register('okamura', () => import('./scenes/okamura.js').then(m => m.build()));
engine.register('mitsuike', () => import('./scenes/mitsuike.js').then(m => m.build()));
engine.register('osakajo', () => import('./scenes/osakajo.js').then(m => m.build()));
engine.register('dotonbori', () => import('./scenes/dotonbori.js').then(m => m.build()));
engine.register('tsutenkaku', () => import('./scenes/tsutenkaku.js').then(m => m.build()));
engine.register('sumiyoshi', () => import('./scenes/sumiyoshi.js').then(m => m.build()));
engine.register('taiyonoto', () => import('./scenes/taiyonoto.js').then(m => m.build()));
engine.register('kaiyukan', () => import('./scenes/kaiyukan.js').then(m => m.build()));
engine.register('umedasky', () => import('./scenes/umedasky.js').then(m => m.build()));
engine.register('harukas', () => import('./scenes/harukas.js').then(m => m.build()));
engine.register('kuromon', () => import('./scenes/kuromon.js').then(m => m.build()));
engine.register('shitennoji', () => import('./scenes/shitennoji.js').then(m => m.build()));
engine.register('nakanoshima', () => import('./scenes/nakanoshima.js').then(m => m.build()));
engine.register('tenmangu', () => import('./scenes/tenmangu.js').then(m => m.build()));
engine.register('tsuruhashi', () => import('./scenes/tsuruhashi.js').then(m => m.build()));
engine.register('nintoku', () => import('./scenes/nintoku.js').then(m => m.build()));
engine.register('minoo', () => import('./scenes/minoo.js').then(m => m.build()));
engine.register('katsuoji', () => import('./scenes/katsuoji.js').then(m => m.build()));
engine.register('kishiwada', () => import('./scenes/kishiwada.js').then(m => m.build()));
engine.register('cosmotower', () => import('./scenes/cosmotower.js').then(m => m.build()));
engine.register('hoshinoburanko', () => import('./scenes/hoshinoburanko.js').then(m => m.build()));
engine.register('kongosan', () => import('./scenes/kongosan.js').then(m => m.build()));
engine.register('kanshinji', () => import('./scenes/kanshinji.js').then(m => m.build()));
engine.register('tondabayashi', () => import('./scenes/tondabayashi.js').then(m => m.build()));
engine.register('sayamaike', () => import('./scenes/sayamaike.js').then(m => m.build()));
engine.register('zoheikyoku', () => import('./scenes/zoheikyoku.js').then(m => m.build()));
engine.register('inunaki', () => import('./scenes/inunaki.js').then(m => m.build()));
engine.register('domyoji', () => import('./scenes/domyoji.js').then(m => m.build()));
engine.register('shinosaka', () => import('./scenes/shinosaka.js').then(m => m.build()));
engine.register('itami', () => import('./scenes/itami.js').then(m => m.build()));
engine.register('kix', () => import('./scenes/kix.js').then(m => m.build()));
engine.register('usj', () => import('./scenes/usj.js').then(m => m.build()));
engine.register('tempozan', () => import('./scenes/tempozan.js').then(m => m.build()));
engine.register('shinsaibashi', () => import('./scenes/shinsaibashi.js').then(m => m.build()));
engine.register('hozenji', () => import('./scenes/hozenji.js').then(m => m.build()));
engine.register('imamiya', () => import('./scenes/imamiya.js').then(m => m.build()));
engine.register('umekita', () => import('./scenes/umekita.js').then(m => m.build()));
engine.register('tennojizoo', () => import('./scenes/tennojizoo.js').then(m => m.build()));
engine.register('kiyomizu', () => import('./scenes/kiyomizu.js').then(m => m.build()));
engine.register('fushimiinari', () => import('./scenes/fushimiinari.js').then(m => m.build()));
engine.register('amanohashidate', () => import('./scenes/amanohashidate.js').then(m => m.build()));
engine.register('kinkakuji', () => import('./scenes/kinkakuji.js').then(m => m.build()));
engine.register('togetsukyo', () => import('./scenes/togetsukyo.js').then(m => m.build()));
engine.register('ginkakuji', () => import('./scenes/ginkakuji.js').then(m => m.build()));
engine.register('nanzenji', () => import('./scenes/nanzenji.js').then(m => m.build()));
engine.register('eikando', () => import('./scenes/eikando.js').then(m => m.build()));
engine.register('heianjingu', () => import('./scenes/heianjingu.js').then(m => m.build()));
engine.register('yasakajinja', () => import('./scenes/yasakajinja.js').then(m => m.build()));
engine.register('hanamikoji', () => import('./scenes/hanamikoji.js').then(m => m.build()));
engine.register('yasakanoto', () => import('./scenes/yasakanoto.js').then(m => m.build()));
engine.register('sanjusangendo', () => import('./scenes/sanjusangendo.js').then(m => m.build()));
engine.register('kyototower', () => import('./scenes/kyototower.js').then(m => m.build()));
engine.register('toji', () => import('./scenes/toji.js').then(m => m.build()));
engine.register('nishihonganji', () => import('./scenes/nishihonganji.js').then(m => m.build()));
engine.register('gosho', () => import('./scenes/gosho.js').then(m => m.build()));
engine.register('nijojo', () => import('./scenes/nijojo.js').then(m => m.build()));
engine.register('nishiki', () => import('./scenes/nishiki.js').then(m => m.build()));
engine.register('pontocho', () => import('./scenes/pontocho.js').then(m => m.build()));
engine.register('shimogamo', () => import('./scenes/shimogamo.js').then(m => m.build()));
engine.register('kamigamo', () => import('./scenes/kamigamo.js').then(m => m.build()));
engine.register('ryoanji', () => import('./scenes/ryoanji.js').then(m => m.build()));
engine.register('kitanotenmangu', () => import('./scenes/kitanotenmangu.js').then(m => m.build()));
engine.register('chikurin', () => import('./scenes/chikurin.js').then(m => m.build()));
engine.register('hozugawa', () => import('./scenes/hozugawa.js').then(m => m.build()));
engine.register('sanzenin', () => import('./scenes/sanzenin.js').then(m => m.build()));
engine.register('kifune', () => import('./scenes/kifune.js').then(m => m.build()));
engine.register('kurama', () => import('./scenes/kurama.js').then(m => m.build()));
engine.register('daigoji', () => import('./scenes/daigoji.js').then(m => m.build()));
engine.register('fushimi', () => import('./scenes/fushimi.js').then(m => m.build()));
engine.register('byodoin', () => import('./scenes/byodoin.js').then(m => m.build()));
engine.register('tofukuji', () => import('./scenes/tofukuji.js').then(m => m.build()));
engine.register('tetsudohaku', () => import('./scenes/tetsudohaku.js').then(m => m.build()));
engine.register('ninnaji', () => import('./scenes/ninnaji.js').then(m => m.build()));
engine.register('ine', () => import('./scenes/ine.js').then(m => m.build()));
engine.register('miyama', () => import('./scenes/miyama.js').then(m => m.build()));
engine.register('fukuchiyama', () => import('./scenes/fukuchiyama.js').then(m => m.build()));
engine.register('yuhigaura', () => import('./scenes/yuhigaura.js').then(m => m.build()));
engine.register('komyoji', () => import('./scenes/komyoji.js').then(m => m.build()));
engine.register('iwashimizu', () => import('./scenes/iwashimizu.js').then(m => m.build()));
engine.register('mimurotoji', () => import('./scenes/mimurotoji.js').then(m => m.build()));
engine.register('shogunzuka', () => import('./scenes/shogunzuka.js').then(m => m.build()));
engine.register('jingoji', () => import('./scenes/jingoji.js').then(m => m.build()));
engine.register('maizuru', () => import('./scenes/maizuru.js').then(m => m.build()));
engine.register('hakataeki', () => import('./scenes/hakataeki.js').then(m => m.build()));
engine.register('kurumeeki', () => import('./scenes/kurumeeki.js').then(m => m.build()));
engine.register('funagoya', () => import('./scenes/funagoya.js').then(m => m.build()));
engine.register('shinomuta', () => import('./scenes/shinomuta.js').then(m => m.build()));
engine.register('fukuokaap', () => import('./scenes/fukuokaap.js').then(m => m.build()));
engine.register('kitakyushuap', () => import('./scenes/kitakyushuap.js').then(m => m.build()));
engine.register('himeji', () => import('./scenes/himeji.js').then(m => m.build()));
engine.register('meriken', () => import('./scenes/meriken.js').then(m => m.build()));
engine.register('kinosaki', () => import('./scenes/kinosaki.js').then(m => m.build()));
engine.register('takeda', () => import('./scenes/takeda.js').then(m => m.build()));
engine.register('kitano', () => import('./scenes/kitano.js').then(m => m.build()));
engine.register('ikuta', () => import('./scenes/ikuta.js').then(m => m.build()));
engine.register('rokko', () => import('./scenes/rokko.js').then(m => m.build()));
engine.register('maya', () => import('./scenes/maya.js').then(m => m.build()));
engine.register('maiko', () => import('./scenes/maiko.js').then(m => m.build()));
engine.register('uonotana', () => import('./scenes/uonotana.js').then(m => m.build()));
engine.register('tenmonkan', () => import('./scenes/tenmonkan.js').then(m => m.build()));
engine.register('izanagi', () => import('./scenes/izanagi.js').then(m => m.build()));
engine.register('nishinomiya', () => import('./scenes/nishinomiya.js').then(m => m.build()));
engine.register('ako', () => import('./scenes/ako.js').then(m => m.build()));
engine.register('izushi', () => import('./scenes/izushi.js').then(m => m.build()));
engine.register('amarube', () => import('./scenes/amarube.js').then(m => m.build()));
engine.register('sasayama', () => import('./scenes/sasayama.js').then(m => m.build()));
engine.register('sumasea', () => import('./scenes/sumasea.js').then(m => m.build()));
engine.register('ikuno', () => import('./scenes/ikuno.js').then(m => m.build()));
engine.register('kiyoshikojin', () => import('./scenes/kiyoshikojin.js').then(m => m.build()));
engine.register('arima', () => import('./scenes/arima.js').then(m => m.build()));
engine.register('nankinmachi', () => import('./scenes/nankinmachi.js').then(m => m.build()));
engine.register('nunobiki', () => import('./scenes/nunobiki.js').then(m => m.build()));
engine.register('yumebutai', () => import('./scenes/yumebutai.js').then(m => m.build()));
engine.register('koshien', () => import('./scenes/koshien.js').then(m => m.build()));
engine.register('shosha', () => import('./scenes/shosha.js').then(m => m.build()));
engine.register('tatsuno', () => import('./scenes/tatsuno.js').then(m => m.build()));
engine.register('yumura', () => import('./scenes/yumura.js').then(m => m.build()));
engine.register('nadagogo', () => import('./scenes/nadagogo.js').then(m => m.build()));
engine.register('amagasaki', () => import('./scenes/amagasaki.js').then(m => m.build()));
engine.register('todaiji', () => import('./scenes/todaiji.js').then(m => m.build()));
engine.register('horyuji', () => import('./scenes/horyuji.js').then(m => m.build()));
engine.register('yoshino', () => import('./scenes/yoshino.js').then(m => m.build()));
engine.register('kasuga', () => import('./scenes/kasuga.js').then(m => m.build()));
engine.register('ishibutai', () => import('./scenes/ishibutai.js').then(m => m.build()));
engine.register('ukimido', () => import('./scenes/ukimido.js').then(m => m.build()));
engine.register('kofukunara', () => import('./scenes/kofukunara.js').then(m => m.build()));
engine.register('naramachi', () => import('./scenes/naramachi.js').then(m => m.build()));
engine.register('wakakusa', () => import('./scenes/wakakusa.js').then(m => m.build()));
engine.register('yakushiji', () => import('./scenes/yakushiji.js').then(m => m.build()));
engine.register('toshodaiji', () => import('./scenes/toshodaiji.js').then(m => m.build()));
engine.register('heijokyu', () => import('./scenes/heijokyu.js').then(m => m.build()));
engine.register('hasenara', () => import('./scenes/hasenara.js').then(m => m.build()));
engine.register('muroji', () => import('./scenes/muroji.js').then(m => m.build()));
engine.register('omiwa', () => import('./scenes/omiwa.js').then(m => m.build()));
engine.register('tanzan', () => import('./scenes/tanzan.js').then(m => m.build()));
engine.register('kashihara', () => import('./scenes/kashihara.js').then(m => m.build()));
engine.register('imaicho', () => import('./scenes/imaicho.js').then(m => m.build()));
engine.register('asukadera', () => import('./scenes/asukadera.js').then(m => m.build()));
engine.register('tanize', () => import('./scenes/tanize.js').then(m => m.build()));
engine.register('totsukawa', () => import('./scenes/totsukawa.js').then(m => m.build()));
engine.register('dorogawa', () => import('./scenes/dorogawa.js').then(m => m.build()));
engine.register('soni', () => import('./scenes/soni.js').then(m => m.build()));
engine.register('ikomasanjo', () => import('./scenes/ikomasanjo.js').then(m => m.build()));
engine.register('hozanji', () => import('./scenes/hozanji.js').then(m => m.build()));
engine.register('shigisan', () => import('./scenes/shigisan.js').then(m => m.build()));
engine.register('katsuragi', () => import('./scenes/katsuragi.js').then(m => m.build()));
engine.register('taimadera', () => import('./scenes/taimadera.js').then(m => m.build()));
engine.register('koriyama', () => import('./scenes/koriyama.js').then(m => m.build()));
engine.register('odaigahara', () => import('./scenes/odaigahara.js').then(m => m.build()));
engine.register('tokeidai', () => import('./scenes/tokeidai.js').then(m => m.build()));
engine.register('hakodateyama', () => import('./scenes/hakodateyama.js').then(m => m.build()));
engine.register('otaruunga', () => import('./scenes/otaruunga.js').then(m => m.build()));
engine.register('jigokudani', () => import('./scenes/jigokudani.js').then(m => m.build()));
engine.register('aoiike', () => import('./scenes/aoiike.js').then(m => m.build()));
engine.register('odorikoen', () => import('./scenes/odorikoen.js').then(m => m.build()));
engine.register('akarengadocho', () => import('./scenes/akarengadocho.js').then(m => m.build()));
engine.register('nijoichiba', () => import('./scenes/nijoichiba.js').then(m => m.build()));
engine.register('jogaiichiba', () => import('./scenes/jogaiichiba.js').then(m => m.build()));
engine.register('susukino', () => import('./scenes/susukino.js').then(m => m.build()));
engine.register('moiwayama', () => import('./scenes/moiwayama.js').then(m => m.build()));
engine.register('hokkaidojingu', () => import('./scenes/hokkaidojingu.js').then(m => m.build()));
engine.register('moerenuma', () => import('./scenes/moerenuma.js').then(m => m.build()));
engine.register('jozankei', () => import('./scenes/jozankei.js').then(m => m.build()));
engine.register('orgeldo', () => import('./scenes/orgeldo.js').then(m => m.build()));
engine.register('yoichi', () => import('./scenes/yoichi.js').then(m => m.build()));
engine.register('kamuimisaki', () => import('./scenes/kamuimisaki.js').then(m => m.build()));
engine.register('hakodateasaichi', () => import('./scenes/hakodateasaichi.js').then(m => m.build()));
engine.register('kanemori', () => import('./scenes/kanemori.js').then(m => m.build()));
engine.register('goryokaku', () => import('./scenes/goryokaku.js').then(m => m.build()));
engine.register('hachimanzaka', () => import('./scenes/hachimanzaka.js').then(m => m.build()));
engine.register('yunokawa', () => import('./scenes/yunokawa.js').then(m => m.build()));
engine.register('onumakoen', () => import('./scenes/onumakoen.js').then(m => m.build()));
engine.register('matsumaejo', () => import('./scenes/matsumaejo.js').then(m => m.build()));
engine.register('toyako', () => import('./scenes/toyako.js').then(m => m.build()));
engine.register('showashinzan', () => import('./scenes/showashinzan.js').then(m => m.build()));
engine.register('shikotsuko', () => import('./scenes/shikotsuko.js').then(m => m.build()));
engine.register('chikyumisaki', () => import('./scenes/chikyumisaki.js').then(m => m.build()));
engine.register('upopoy', () => import('./scenes/upopoy.js').then(m => m.build()));
engine.register('erimomisaki', () => import('./scenes/erimomisaki.js').then(m => m.build()));
engine.register('asahiyamazoo', () => import('./scenes/asahiyamazoo.js').then(m => m.build()));
engine.register('sounkyo', () => import('./scenes/sounkyo.js').then(m => m.build()));
engine.register('asahidake', () => import('./scenes/asahidake.js').then(m => m.build()));
engine.register('lavenderfarm', () => import('./scenes/lavenderfarm.js').then(m => m.build()));
engine.register('shikisai', () => import('./scenes/shikisai.js').then(m => m.build()));
engine.register('tokachigawa', () => import('./scenes/tokachigawa.js').then(m => m.build()));
engine.register('kofukueki', () => import('./scenes/kofukueki.js').then(m => m.build()));
engine.register('kitanoyatai', () => import('./scenes/kitanoyatai.js').then(m => m.build()));
engine.register('akankotan', () => import('./scenes/akankotan.js').then(m => m.build()));
engine.register('mashuko', () => import('./scenes/mashuko.js').then(m => m.build()));
engine.register('bihorotoge', () => import('./scenes/bihorotoge.js').then(m => m.build()));
engine.register('kushiroshitsugen', () => import('./scenes/kushiroshitsugen.js').then(m => m.build()));
engine.register('washoichiba', () => import('./scenes/washoichiba.js').then(m => m.build()));
engine.register('shiretokogoko', () => import('./scenes/shiretokogoko.js').then(m => m.build()));
engine.register('oshinkoshin', () => import('./scenes/oshinkoshin.js').then(m => m.build()));
engine.register('abashirikangoku', () => import('./scenes/abashirikangoku.js').then(m => m.build()));
engine.register('nosappu', () => import('./scenes/nosappu.js').then(m => m.build()));
engine.register('soyamisaki', () => import('./scenes/soyamisaki.js').then(m => m.build()));
engine.register('rishiri', () => import('./scenes/rishiri.js').then(m => m.build()));
engine.register('rebun', () => import('./scenes/rebun.js').then(m => m.build()));
engine.register('shurijo', () => import('./scenes/shurijo.js').then(m => m.build()));
engine.register('churaumi', () => import('./scenes/churaumi.js').then(m => m.build()));
engine.register('manzamo', () => import('./scenes/manzamo.js').then(m => m.build()));
engine.register('makishi', () => import('./scenes/makishi.js').then(m => m.build()));
engine.register('kabira', () => import('./scenes/kabira.js').then(m => m.build()));
engine.register('yachimun', () => import('./scenes/yachimun.js').then(m => m.build()));
engine.register('naminoue', () => import('./scenes/naminoue.js').then(m => m.build()));
engine.register('shikinaen', () => import('./scenes/shikinaen.js').then(m => m.build()));
engine.register('kinjo', () => import('./scenes/kinjo.js').then(m => m.build()));
engine.register('iyumachi', () => import('./scenes/iyumachi.js').then(m => m.build()));
engine.register('sefa', () => import('./scenes/sefa.js').then(m => m.build()));
engine.register('gyokusendo', () => import('./scenes/gyokusendo.js').then(m => m.build()));
engine.register('himeyuri', () => import('./scenes/himeyuri.js').then(m => m.build()));
engine.register('heiwakinen', () => import('./scenes/heiwakinen.js').then(m => m.build()));
engine.register('mihama', () => import('./scenes/mihama.js').then(m => m.build()));
engine.register('nakagusuku', () => import('./scenes/nakagusuku.js').then(m => m.build()));
engine.register('katsuren', () => import('./scenes/katsuren.js').then(m => m.build()));
engine.register('zakimi', () => import('./scenes/zakimi.js').then(m => m.build()));
engine.register('nakijin', () => import('./scenes/nakijin.js').then(m => m.build()));
engine.register('kaichudoro', () => import('./scenes/kaichudoro.js').then(m => m.build()));
engine.register('zanpa', () => import('./scenes/zanpa.js').then(m => m.build()));
engine.register('maeda', () => import('./scenes/maeda.js').then(m => m.build()));
engine.register('kouri', () => import('./scenes/kouri.js').then(m => m.build()));
engine.register('bise', () => import('./scenes/bise.js').then(m => m.build()));
engine.register('hedo', () => import('./scenes/hedo.js').then(m => m.build()));
engine.register('maehama', () => import('./scenes/maehama.js').then(m => m.build()));
engine.register('higashihenna', () => import('./scenes/higashihenna.js').then(m => m.build()));
engine.register('irabu', () => import('./scenes/irabu.js').then(m => m.build()));
engine.register('taketomi', () => import('./scenes/taketomi.js').then(m => m.build()));
engine.register('umikaji', () => import('./scenes/umikaji.js').then(m => m.build()));
engine.register('miho', () => import('./scenes/miho.js').then(m => m.build()));
engine.register('sengentaisha', () => import('./scenes/sengentaisha.js').then(m => m.build()));
engine.register('atami', () => import('./scenes/atami.js').then(m => m.build()));
engine.register('shuzenji', () => import('./scenes/shuzenji.js').then(m => m.build()));
engine.register('sumatakyo', () => import('./scenes/sumatakyo.js').then(m => m.build()));
engine.register('kunozan', () => import('./scenes/kunozan.js').then(m => m.build()));
engine.register('nihondaira', () => import('./scenes/nihondaira.js').then(m => m.build()));
engine.register('shimizuko', () => import('./scenes/shimizuko.js').then(m => m.build()));
engine.register('sunpujo', () => import('./scenes/sunpujo.js').then(m => m.build()));
engine.register('aobaoden', () => import('./scenes/aobaoden.js').then(m => m.build()));
engine.register('fujishiraito', () => import('./scenes/fujishiraito.js').then(m => m.build()));
engine.register('tanukiko', () => import('./scenes/tanukiko.js').then(m => m.build()));
engine.register('numazuko', () => import('./scenes/numazuko.js').then(m => m.build()));
engine.register('mishimataisha', () => import('./scenes/mishimataisha.js').then(m => m.build()));
engine.register('mishimatsuri', () => import('./scenes/mishimatsuri.js').then(m => m.build()));
engine.register('nirayama', () => import('./scenes/nirayama.js').then(m => m.build()));
engine.register('kinomiya', () => import('./scenes/kinomiya.js').then(m => m.build()));
engine.register('jogasaki', () => import('./scenes/jogasaki.js').then(m => m.build()));
engine.register('omuroyama', () => import('./scenes/omuroyama.js').then(m => m.build()));
engine.register('tokaikan', () => import('./scenes/tokaikan.js').then(m => m.build()));
engine.register('kawazu', () => import('./scenes/kawazu.js').then(m => m.build()));
engine.register('nanadaru', () => import('./scenes/nanadaru.js').then(m => m.build()));
engine.register('joren', () => import('./scenes/joren.js').then(m => m.build()));
engine.register('perryroad', () => import('./scenes/perryroad.js').then(m => m.build()));
engine.register('irozaki', () => import('./scenes/irozaki.js').then(m => m.build()));
engine.register('dogashima', () => import('./scenes/dogashima.js').then(m => m.build()));
engine.register('kanzanji', () => import('./scenes/kanzanji.js').then(m => m.build()));
engine.register('hamamatsujo', () => import('./scenes/hamamatsujo.js').then(m => m.build()));
engine.register('shinkanaya', () => import('./scenes/shinkanaya.js').then(m => m.build()));
engine.register('horaibashi', () => import('./scenes/horaibashi.js').then(m => m.build()));
engine.register('okuoikojo', () => import('./scenes/okuoikojo.js').then(m => m.build()));
engine.register('yaizu', () => import('./scenes/yaizu.js').then(m => m.build()));
engine.register('omaezaki', () => import('./scenes/omaezaki.js').then(m => m.build()));
engine.register('kakegawajo', () => import('./scenes/kakegawajo.js').then(m => m.build()));
engine.register('okunijinja', () => import('./scenes/okunijinja.js').then(m => m.build()));
engine.register('nagoyajo', () => import('./scenes/nagoyajo.js').then(m => m.build()));
engine.register('atsuta', () => import('./scenes/atsuta.js').then(m => m.build()));
engine.register('korankei', () => import('./scenes/korankei.js').then(m => m.build()));
engine.register('inuyamajo', () => import('./scenes/inuyamajo.js').then(m => m.build()));
engine.register('miraitower', () => import('./scenes/miraitower.js').then(m => m.build()));
engine.register('osukannon', () => import('./scenes/osukannon.js').then(m => m.build()));
engine.register('midland', () => import('./scenes/midland.js').then(m => m.build()));
engine.register('meiekiichiba', () => import('./scenes/meiekiichiba.js').then(m => m.build()));
engine.register('sangyokan', () => import('./scenes/sangyokan.js').then(m => m.build()));
engine.register('tokugawaen', () => import('./scenes/tokugawaen.js').then(m => m.build()));
engine.register('higashiyamazoo', () => import('./scenes/higashiyamazoo.js').then(m => m.build()));
engine.register('nagoyaminato', () => import('./scenes/nagoyaminato.js').then(m => m.build()));
engine.register('arimatsu', () => import('./scenes/arimatsu.js').then(m => m.build()));
engine.register('meijimura', () => import('./scenes/meijimura.js').then(m => m.build()));
engine.register('kamagaki', () => import('./scenes/kamagaki.js').then(m => m.build()));
engine.register('tokoname', () => import('./scenes/tokoname.js').then(m => m.build()));
engine.register('centrair', () => import('./scenes/centrair.js').then(m => m.build()));
engine.register('handaunga', () => import('./scenes/handaunga.js').then(m => m.build()));
engine.register('nomasaki', () => import('./scenes/nomasaki.js').then(m => m.build()));
engine.register('himakajima', () => import('./scenes/himakajima.js').then(m => m.build()));
engine.register('sakushima', () => import('./scenes/sakushima.js').then(m => m.build()));
engine.register('okazakijo', () => import('./scenes/okazakijo.js').then(m => m.build()));
engine.register('hatcho', () => import('./scenes/hatcho.js').then(m => m.build()));
engine.register('shikizakura', () => import('./scenes/shikizakura.js').then(m => m.build()));
engine.register('takeshima', () => import('./scenes/takeshima.js').then(m => m.build()));
engine.register('toyokawainari', () => import('./scenes/toyokawainari.js').then(m => m.build()));
engine.register('nonhoi', () => import('./scenes/nonhoi.js').then(m => m.build()));
engine.register('iragomisaki', () => import('./scenes/iragomisaki.js').then(m => m.build()));
engine.register('horaiji', () => import('./scenes/horaiji.js').then(m => m.build()));
engine.register('chausuyama', () => import('./scenes/chausuyama.js').then(m => m.build()));
engine.register('isenaiku', () => import('./scenes/isenaiku.js').then(m => m.build()));
engine.register('igaueno', () => import('./scenes/igaueno.js').then(m => m.build()));
engine.register('nabana', () => import('./scenes/nabana.js').then(m => m.build()));
engine.register('meotoiwa', () => import('./scenes/meotoiwa.js').then(m => m.build()));
engine.register('yokoyama', () => import('./scenes/yokoyama.js').then(m => m.build()));
engine.register('oharaimachi', () => import('./scenes/oharaimachi.js').then(m => m.build()));
engine.register('isegeku', () => import('./scenes/isegeku.js').then(m => m.build()));
engine.register('asamayama', () => import('./scenes/asamayama.js').then(m => m.build()));
engine.register('tobasuikan', () => import('./scenes/tobasuikan.js').then(m => m.build()));
engine.register('shinjushima', () => import('./scenes/shinjushima.js').then(m => m.build()));
engine.register('toshijima', () => import('./scenes/toshijima.js').then(m => m.build()));
engine.register('ishigami', () => import('./scenes/ishigami.js').then(m => m.build()));
engine.register('shimaspain', () => import('./scenes/shimaspain.js').then(m => m.build()));
engine.register('daiozaki', () => import('./scenes/daiozaki.js').then(m => m.build()));
engine.register('takihara', () => import('./scenes/takihara.js').then(m => m.build()));
engine.register('magose', () => import('./scenes/magose.js').then(m => m.build()));
engine.register('onigajo', () => import('./scenes/onigajo.js').then(m => m.build()));
engine.register('hananoiwaya', () => import('./scenes/hananoiwaya.js').then(m => m.build()));
engine.register('maruyamasenmaida', () => import('./scenes/maruyamasenmaida.js').then(m => m.build()));
engine.register('akame', () => import('./scenes/akame.js').then(m => m.build()));
engine.register('sekijuku', () => import('./scenes/sekijuku.js').then(m => m.build()));
engine.register('suzukacircuit', () => import('./scenes/suzukacircuit.js').then(m => m.build()));
engine.register('tsubaki', () => import('./scenes/tsubaki.js').then(m => m.build()));
engine.register('gozaisho', () => import('./scenes/gozaisho.js').then(m => m.build()));
engine.register('nagashimapark', () => import('./scenes/nagashimapark.js').then(m => m.build()));
engine.register('yokkaichiport', () => import('./scenes/yokkaichiport.js').then(m => m.build()));
engine.register('yukijinja', () => import('./scenes/yukijinja.js').then(m => m.build()));
engine.register('senjuji', () => import('./scenes/senjuji.js').then(m => m.build()));
engine.register('matsusakajo', () => import('./scenes/matsusakajo.js').then(m => m.build()));
engine.register('takivillage', () => import('./scenes/takivillage.js').then(m => m.build()));
engine.register('kamakura', () => import('./scenes/kamakura.js').then(m => m.build()));
for (const p of PLACES) if (p.kind === 'photo') engine.register(p.scene, () => photo.build(p));
// 絵のない名所は、写真の名所のしくみに空の絵を渡して使う
for (const p of PLACES) if (p.kind === 'plain') engine.register(p.scene, () => photo.build({ ...p, photo: { src: PLAIN_BG } }));

const view = document.getElementById('view');
let closeViewer = null, lastName = '';
const ui = (() => { try { return Object.assign({ cat: 'all', seen: 'all', sort: 'near' }, JSON.parse(localStorage.getItem('tabiquest:ui') || '{}')); } catch (e) { return { cat: 'all', seen: 'all' }; } })();
const saveUi = () => { try { localStorage.setItem('tabiquest:ui', JSON.stringify(ui)); } catch (e) {} };

function header() {
  document.getElementById('pts').textContent = `${book().points}pt`;
  document.getElementById('debugBadge').hidden = mode() !== 'debug';
  document.getElementById('debugReload').hidden = !DEBUG;
  { const v = document.getElementById('debugVer'); if (v) { v.hidden = !DEBUG; v.textContent = `v${VERSION}`; } }   // デバッグ版：いま読んでいる版（最新を読むボタンの横）
}
// デバッグ版：「最新を読む」＝新しい版があれば、変わった物だけ読んで、すぐ切りかえる（sw.js の apply）。絵の保存は消さない。記録（localStorage）も消さない
//   いまが最新のときに、もう一度押すと、前からの動き：オフライン用の保存（Service Worker とキャッシュ）をぜんぶ消して、読み込み直す（保存がおかしいとき用）
let hardReload = 0;
export async function reloadLatest() {
  const ctl = navigator.serviceWorker?.controller;
  if (ctl && Date.now() > hardReload) {
    toast('新しい版を確かめています…');
    const r = await new Promise(ok => { const ch = new MessageChannel(); ch.port1.onmessage = e => ok(e.data); setTimeout(() => ok(null), 120000); ctl.postMessage({ type: 'apply' }, [ch.port2]); });
    if (r?.ok) { toast('新しい版にします'); setTimeout(() => location.reload(), 300); return; }
    if (r?.state === 'latest') { toast(`いまが最新です（v${VERSION}）。もう一度押すと、保存を消して読みなおします`); hardReload = Date.now() + 8000; setTimeout(() => { hardReload = 0; }, 8000); return; }
    if (r?.state !== 'local') { toast('新しい版を読みこめませんでした。電波のよい所で、もう一度ためしてください'); return; }
  }
  hardReload = 0;
  toast('最新の版を読み込みます…');
  try { for (const r of await navigator.serviceWorker?.getRegistrations?.() || []) await r.unregister(); } catch (e) {}
  try { for (const k of await caches.keys()) await caches.delete(k); } catch (e) {}
  const u = new URL(location.href); u.searchParams.set('v', Date.now().toString(36)); location.replace(u.toString());   // アドレスを変えて、ブラウザの保存も通らないように
}
document.getElementById('debugReload').onclick = reloadLatest;

function route() {
  closeViewer?.(); closeViewer = null;
  const [name, ...args] = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  if (name === 'home' || name === 'shop') {   // ホーム（前のショップは家具だけだったので、ホームへ）
    document.querySelectorAll('nav.tabs a').forEach(a => { if (a.dataset.tab === 'home') a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    header(); view.classList.remove('mapmode');
    closeViewer = renderHome(view, { header });
    window.scrollTo(0, 0); return;
  }
  if (name === 'jissha') {   // 実写で撮る（ホームの「実写」から。全画面）。とじたらホームへ。画面のコードと奥行きの AI は、使うときだけ読みこむ
    document.querySelectorAll('nav.tabs a').forEach(a => { if (a.dataset.tab === 'home') a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    header(); view.classList.remove('mapmode');
    import('./jissha.js').then(m => { if (location.hash.replace(/^#\/?/, '').split('/')[0] !== 'jissha') return; closeViewer?.(); closeViewer = m.openJissha({ onClose: () => { closeViewer = null; location.hash = '#/home'; } }); })
      .catch(() => { toast('実写をひらけませんでした'); location.hash = '#/home'; });
    return;
  }
  const tab = ['zukan', 'place', 'card', 'preview', 'goals', 'calendar', 'timeline'].includes(name) ? 'zukan' : ['settings', 'map'].includes(name) ? name : name === 'mihon' && DEBUG ? 'settings' : 'list';
  document.querySelectorAll('nav.tabs a').forEach(a => { if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  header();
  view.classList.toggle('mapmode', tab === 'map');
  const from = lastName; lastName = name;
  if (name === 'mihon' && DEBUG) renderMihon(view);   // 見本帳（デバッグ版だけ）
  else if (tab === 'map') renderMap(view);
  else if (tab === 'list') renderList();
  else if (tab === 'settings') renderSettings();
  else if (name === 'goals') renderGoals(view);
  else if (name === 'calendar' || name === 'timeline') renderTimeline(view);   // calendar は前の版のリンク用
  else if (name === 'place') renderPlace(view, args[0]);
  else if (name === 'card') {
    const c = book().cards.find(x => x.id === args[0]);
    if (c) renderPlace(view, c.placeId); else renderZukan(view);
    let posing = false; try { posing = sessionStorage.getItem('tabiquest:posing') === args[0]; } catch (e) {}
    closeViewer = openViewer({ cardId: args[0], posing, onClose: () => { try { sessionStorage.removeItem('tabiquest:posing'); } catch (e) {} closeViewer = null; history.length > 1 ? history.back() : (location.hash = '#/zukan'); } });
  } else if (name === 'preview') {
    renderZukan(view);
    closeViewer = openViewer({ preview: { placeId: args[0], time: args[1], weather: args[2], season: args[3] }, onClose: () => { closeViewer = null; location.hash = from === 'mihon' ? '#/mihon' : '#/settings'; } });
  } else renderZukan(view);
  if (!['card', 'preview', 'mihon'].includes(name)) window.scrollTo(0, 0);
}
addEventListener('hashchange', route);

// ---- 名所の一覧 ----
// 上に「いちばん近い名所」を大きく（カードの絵の中にキャラが立っている）。押すボタンはそこの1つだけ
// その下に、近い順のチケット（2列）。まだ行っていない名所の絵はうすい灰色にして、行ってからのお楽しみにする
// 現在地がわかっていれば「いま到着できる／近く／日帰りで／遠く」に分ける。わからなければ番号順
const RANGES = [['can', 'いま到着できます'], [2000, '近く（2km以内）'], [50000, '日帰りで行ける（50km以内）'], [Infinity, '遠く']];
// 名所の絵：行ったことがあれば最新のカード、なければいまの時間帯の絵
// noChara：カードの中のキャラを絵の外へ出して、景色だけにする（上の大きな絵では、案内役のキャラを別に立たせるため）
function placeArt(p, el, cs = cardsOf(p.id), noChara = false) {
  const off = st => noChara ? { ...st, photo: { ...(st.photo || {}), x: 9 } } : st;
  if (p.kind === 'plain' && !cs.length) el.prepend(img(PLAIN_BG, ''));
  else if (cs.length) snapshot(p.scene, off(cs.find(c => c.fav) || cs[0])).then(u => el.prepend(img(u, p.alt)));   // お気に入りのカードがあればそれ、なければいちばん新しいカード
  else if (p.kind === 'photo' && !noChara) el.prepend(img(p.photo.src, ''));
  else snapshot(p.scene, off({ time: renderTime(p, timeOfDay(new Date())), weather: 'clear' })).then(u => el.prepend(img(u, '')));
}
function renderList() {
  const pos = current(), fake = pos?.fake, stale = !fake && isStale();   // stale：現在地を確かめてから5分をすぎた（到着の前に、もう一度確かめてもらう）
  const nowText = fake ? `デバッグ：${esc(placeById(settings.loc)?.name || 'どこでもない場所')}にいることにしています`
    : here.busy ? '現在地を確かめています…'
    : here.error ? `<span class="warn">${esc(here.error)}</span>`
    : stale ? `<span class="warn">${here.at.getHours()}:${String(here.at.getMinutes()).padStart(2, '0')} に確かめた現在地です。時間がたったので、もう一度、現在地を確かめてください</span>`
    : pos ? `${here.at.getHours()}:${String(here.at.getMinutes()).padStart(2, '0')} の現在地から近い順${pos.acc > 200 ? `<br><span class="warn">誤差が約${Math.round(pos.acc)}mと大きいので、空の見える場所でもう一度確かめてください</span>` : ''}`
    : '';
  const cats = CATEGORIES.filter(c => PLACES.some(p => p.categories.includes(c)));
  let list = PLACES.filter(p => (ui.cat === 'all' || p.categories.includes(ui.cat)) && (ui.seen === 'all' || (ui.seen === 'yes') === visited(p.id)));
  const byPref = ui.sort === 'pref';   // 並べ方：近い順（現在地がわかるとき）／県ごと（県の番号順、その中は名所の番号順）
  if (byPref) list = [...list].sort((a, z) => (a.no || '') < (z.no || '') ? -1 : (a.no || '') > (z.no || '') ? 1 : 0);
  else if (pos) list = [...list].sort((a, z) => statusOf(a).d - statusOf(z).d);
  const got = PLACES.filter(p => visited(p.id)).length;
  // いちばん近い名所（現在地がわかるとき）
  const near = pos ? PLACES.reduce((a, p) => (!a || statusOf(p).d < statusOf(a).d ? p : a), null) : null, nst = near && statusOf(near);
  const say = !pos ? (here.busy ? '現在地を確かめているよ…' : '現在地を確かめると、近くの名所を案内するよ')
    : stale ? 'もう一度、現在地を確かめてね'
    : nst.inside ? '着いたよ！ここで撮ろう' : `${esc(near.name)}まで あと ${fmtDist(nst.d)}`;
  const cta = near && nst.inside ? `<button class="cta" data-arrive="${near.id}">${icon('camera', 20)}到着して カードを撮る</button>`
    : fake ? `<a class="cta sub" href="#/place/${near.id}">名所のページを見る</a>`
    : `<button class="cta${pos && !stale ? ' sub' : ''}" id="locate" ${here.busy ? 'disabled' : ''}>${icon('locate', 20)}${pos ? 'もう一度 現在地を確かめる' : '現在地を確かめる'}</button>`;
  view.innerHTML = `<div class="listwrap">
    <section class="lhero${near ? '' : ' empty'}">
      <div class="lh-art"></div><img class="lh-chara" src="ui/chara_wave.png" alt="">
      ${near ? `<a class="hit" href="#/place/${near.id}" aria-label="${esc(near.name)}を見る"></a>` : ''}
      <p class="bubble">${say}</p>
    </section>
    <section class="lh-card">
      <div class="lh-t"><small>${near ? (nst.inside ? 'いま いる場所' : 'いちばん近い名所') : 'タビクエ'}</small><b>${near ? esc(near.name) : '近くの名所をさがそう'}</b></div>
      <span class="lh-d">${near ? fmtDist(nst.d) : `${got} / ${PLACES.length}`}</span>
      ${cta}
      ${nowText ? `<p class="nowline">${nowText}</p>` : ''}
    </section>
    <div class="lhead"><h2>名所</h2><span class="prog"><b>${got}</b> / ${PLACES.length} か所 行った</span></div>
    <div class="filters">
      <div class="chips-row" role="group" aria-label="並べ方">${[['near', '近い順'], ['pref', '県ごと']].map(([v, l]) => `<button data-sort="${v}" aria-pressed="${ui.sort === v}">${l}</button>`).join('')}</div>
      <div class="chips-row" role="group" aria-label="行った／まだ">${[['all', 'ぜんぶ'], ['no', 'まだ'], ['yes', '行った']].map(([v, l]) => `<button data-seen="${v}" aria-pressed="${ui.seen === v}">${l}</button>`).join('')}<span class="sep"></span>${cats.map(c => `<button data-cat="${esc(c)}" aria-pressed="${ui.cat === c}">${esc(c)}</button>`).join('')}</div>
    </div>
    <div id="spots"></div></div>`;
  const wrap = view.querySelector('.listwrap');
  if (near) placeArt(near, wrap.querySelector('.lh-art'), undefined, true);
  wrap.querySelector('#locate')?.addEventListener('click', async () => { here.busy = true; renderList(); await locate(); renderList(); });
  wrap.querySelector('.filters').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.cat) ui.cat = ui.cat === b.dataset.cat ? 'all' : b.dataset.cat;   // カテゴリはもう一度押すと解除
    if (b.dataset.seen) ui.seen = b.dataset.seen;
    if (b.dataset.sort) ui.sort = b.dataset.sort;
    saveUi(); renderList();
  };
  const box = wrap.querySelector('#spots');
  if (!list.length) box.innerHTML = '<p class="note empty">この条件の名所はありません。</p>';
  let range = null, grid = null;
  for (const p of list) {
    const cs = cardsOf(p.id), st = statusOf(p), been = cs.length > 0;
    const r = byPref ? p.pref : pos ? RANGES.find(([k]) => k === 'can' ? st.inside : st.d <= k) : 'all';
    if (r !== range || !grid) {   // 県ごと、または距離のまとまりごとに見出しを入れる
      range = r;
      if (byPref) { const inP = PLACES.filter(x => x.pref === p.pref); box.insertAdjacentHTML('beforeend', `<h3 class="range">${esc(p.pref)}　${inP.filter(x => visited(x.id)).length} / ${inP.length}</h3>`); }
      else if (pos) box.insertAdjacentHTML('beforeend', `<h3 class="range${r[0] === 'can' ? ' can' : ''}">${r[1]}</h3>`);
      grid = document.createElement('div'); grid.className = 'tickets'; box.append(grid);
    }
    const el = document.createElement('section'); el.className = 'ticket' + (st.inside ? ' can' : '') + (been ? '' : ' yet') + (p.kind === 'plain' && !been ? ' plain' : ''); el.setAttribute('aria-label', p.name);
    el.innerHTML = `<a class="hit" href="#/place/${p.id}" aria-label="${esc(p.name)}を見る"></a>
      <div class="art">${p.kind === 'plain' && !been ? icon('place', 34) : ''}${cs.length > 1 ? `<span class="cnt">×${cs.length}</span>` : ''}${been ? '' : '<span class="yetpill">まだ</span>'}${p.kind === 'photo' || p.kind === 'plain' ? '<span class="kari-s">仮</span>' : ''}${(DEBUG || st.inside) && p !== (nst?.inside ? near : null) ? `<button class="go" data-arrive="${p.id}" aria-label="${esc(p.name)}に到着する">${icon('camera', 18)}<span>到着</span></button>` : ''}</div>
      <div class="tk-b"><b>${esc(p.name)}</b><small>${esc(p.city.replace(/[^市]*$/, '') || p.city)}${st.known ? ` ・ <span class="d">${fmtDist(st.d)}</span>` : ''}</small></div>`;
    grid.append(el);
    placeArt(p, el.querySelector('.art'), cs);
  }
  // 「到着できます」を出したまま5分をすぎたら、出しなおす（古い現在地のまま、到着のボタンが残らないように）
  if (pos && !fake && !stale && !DEBUG && wrap.querySelector('[data-arrive]')) setTimeout(() => { if (wrap.isConnected && isStale()) renderList(); }, Math.max(0, STALE_MS - (Date.now() - here.at)) + 500);
  wrap.onclick = async e => {
    const btn = e.target.closest('[data-arrive]'); if (!btn) return;
    const p = placeById(btn.dataset.arrive);
    if (!DEBUG && isStale()) { toast('現在地を確かめてから時間がたちました。もう一度、現在地を確かめてください', 4500); renderList(); return; }   // 5分をすぎた現在地では到着できない
    if (!DEBUG && !statusOf(p).inside) return;   // デバッグ版は、どこにいても到着できる
    btn.disabled = true; if (btn.classList.contains('cta')) btn.textContent = '天気を確かめています…';
    const v = await conditionsAt(p, current()), r = arrive(p, v); header();
    const act = await playArrival(p, r.card, r, {});
    checkGoals(); header();
    if (!r.saved) toast(SAVE_FAIL, 6000);   // カードを端末に保存できなかった（演出の間に知らせが消えるので、もう一度）
    // 「撮影する」：そのカードを、撮影の操作を開いた状態で出す。「あとで撮影する」：名所の一覧に戻る（図鑑からいつでも撮影できる）
    if (act === 'photo') { try { sessionStorage.setItem('tabiquest:posing', r.card.id); } catch (e) {} location.hash = `#/card/${r.card.id}`; } else { renderList(); header(); }
  };
}

// ---- 設定 ----
let taps = 0, tapT = 0;
async function renderSettings() {
  const b = book(), got = PLACES.filter(p => visited(p.id)).length, m = mode();
  const items = PLACES.filter(p => b.items[p.item.id]).map(p => `${esc(p.item.name)} ×${b.items[p.item.id]}`);
  const last = goalList().filter(g => b.goals[g.id]).sort((x, y) => String(b.goals[y.id]).localeCompare(String(b.goals[x.id])))[0];
  const row = (tag, attrs, ic, label, sub = '') => `<${tag} class="srow" ${attrs}><span class="si">${icon(ic, 19)}</span><span class="st">${label}${sub ? `<small>${sub}</small>` : ''}</span><span class="sc" aria-hidden="true">›</span></${tag}>`;
  view.innerHTML = `<div class="phead"><h1>設定</h1>${m === 'debug' ? '<span class="prog">デバッグ用の記録</span>' : ''}</div>
    <section class="prof">
      <div class="pf-pic"><img src="ui/chara_wave.png" alt="いっしょに旅しているキャラ"></div>
      <div class="pf-b"><small>いっしょに旅しているキャラ</small><b>キャラ1</b>
        <span class="ttl">${last ? esc(last.title) : '称号はまだ'}</span>
        <div class="stats"><div><b>${b.points}</b><span>pt</span></div><div><b>${got}<small>/${PLACES.length}</small></b><span>名所</span></div><div><b>${b.cards.length}</b><span>カード</span></div><div><b>${items.length}</b><span>アイテム</span></div></div></div>
    </section>
    ${items.length ? `<p class="note pad">${items.join('　')}</p>` : ''}
    <h3 class="gh">キャラ</h3>
    <p class="note pad">キャラの見た目は、ホームの「お着替え」で変えられます。</p>
    <div class="group persona"><h2>キャラの性格</h2><p class="note">ホームのふきだしの話し方が変わります。</p>
      <div class="chips-row">${PERSONAS.map(p => `<button data-persona="${p.id}" aria-pressed="${p.id === charaPersona()}">${esc(p.name)}</button>`).join('')}</div>
      <p class="note pv"></p></div>
    <div class="srows">${row('a', 'href="#/goals"', 'star', '称号とアチーブメント')}</div>
    <h3 class="gh">記録の保存</h3>
    <div class="srows">${row('button', 'data-a="export"', 'down', 'ファイルに書き出す')}${row('button', 'data-a="import"', 'up', 'ファイルから読み込む')}</div>
    <input type="file" id="importFile" accept="application/json,.json" hidden>
    <p class="note pad">記録はこの端末の中だけにあります。機種変更やブラウザのデータ消去にそなえて、ときどきファイルに書き出してください。<br>書き出すファイルに、実写とお店の写真は入りません。大切な写真は、スマホにも保存してください。${m === 'debug' ? '<br><b>いまはデバッグ用の記録が対象です。</b>' : ''}</p>
    <p class="note pad" id="persist">消さないでの設定：確かめています…</p>
    <h3 class="gh">このアプリについて</h3>
    <div class="srows">
      <details class="sdet"><summary>${row('span', '', 'info', '位置情報と天気のこと')}</summary><div class="sbody">
        <p class="note">位置情報は「現在地を確かめる」を押したときだけ使います。到着したときは、天気を調べるために、だいたいの位置（約1km単位）を Open-Meteo に送ります。</p>
        <p class="note">端末で「動きを減らす」をオンにしていると、到着演出を省略します。</p>
        <p class="note">朝・昼の絵がないドット絵の名所では、いちばん近い時間帯の絵で表示します。</p></div></details>
      <details class="sdet"><summary>${row('span', '', 'photo', '写真のクレジット', '仮の名所の写真と天気のデータ')}</summary><div class="sbody">
        <ul class="credits">${PLACES.filter(p => p.kind === 'photo').map(p => `<li>${esc(p.name)}：${esc(p.photo.author)}、<a href="${esc(p.photo.page)}" target="_blank" rel="noopener">Wikimedia Commons</a>、${p.photo.license_url ? `<a href="${esc(p.photo.license_url)}" target="_blank" rel="noopener">${esc(p.photo.license)}</a>` : esc(p.photo.license)}（9:16に切り抜き）</li>`).join('')}</ul>
        <p class="note">天気：<a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>（CC BY 4.0）</p></div></details>
    </div>
    <div id="dbg"></div>
    <button class="ver" id="ver">タビクエ v${VERSION}</button>`;
  const pv = view.querySelector('.persona .pv'), sample = () => loadSerifu().then(d => { pv.textContent = `「${pick(d.places.minatomirai)[0]}」`; }).catch(() => {});
  sample();
  view.querySelectorAll('[data-persona]').forEach(bt => bt.onclick = () => { setCharaPersona(bt.dataset.persona); view.querySelectorAll('[data-persona]').forEach(x => x.setAttribute('aria-pressed', String(x === bt))); sample(); });
  { let n = 0, t = 0; view.querySelector('#ver').onclick = () => {   // 版名を5回つづけて押す＝最新の版を読む（2026-12-09 くりた「バージョン名を連打したら更新」）。いまが最新なら、もう5回で保存を消して読みなおす
      const now = Date.now(); n = now - t < 1500 ? n + 1 : 1; t = now;
      if (n >= 5) { n = 0; reloadLatest(); } else if (n >= 3) toast(`あと${5 - n}回で、最新の版を読みます`); }; }
  const dbgBox = view.querySelector('#dbg');
  if (DEBUG) renderDebug(dbgBox, () => { header(); renderSettings(); });   // デバッグ版（?debug を付けて開いたとき）だけ
  const file = view.querySelector('#importFile');
  view.querySelector('[data-a=export]').onclick = () => {
    const blob = new Blob([exportBook()], { type: 'application/json' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = `tabiquest-${m === 'debug' ? 'debug' : 'kiroku'}-${fmtDate(null, '')}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000); toast('記録を書き出しました');
  };
  view.querySelector('[data-a=import]').onclick = () => file.click();
  file.onchange = async () => {
    const f = file.files[0]; if (!f) return;
    try {
      const text = await f.text(), j = JSON.parse(text);
      if (j.kind && j.kind !== m && !confirm(`このファイルは${j.kind === 'debug' ? 'デバッグ用' : '本番'}の記録です。いまの${m === 'debug' ? 'デバッグ用' : '本番'}の記録に読み込みますか？`)) return;
      if (!confirm(`いまの${m === 'debug' ? 'デバッグ用' : '本番'}の記録を、ファイルの中身で置きかえます。よろしいですか？`)) return;
      const r = importBook(text); toast(`読み込みました（カード ${r.cards}まい）`); header(); renderSettings();
    } catch (e) { toast('読み込めませんでした：' + e.message, 4000); }
  };
  const ok = await persist(), pe = view.querySelector('#persist');
  if (pe) pe.textContent = ok ? '消さないでの設定：オン（ブラウザが記録を自動で消さないようにしています）' : '消さないでの設定：オフ（ホーム画面に追加すると、オンになりやすくなります）';
}

// 調べ用（2026-12-02 アンドロイドの Chrome でホームの背景が出ない件。DevTools をつなぐと先へ進むので、画面の左上に状態を出す）：?bgdbg
if (new URLSearchParams(location.search).has('bgdbg')) {
  const D = { iv: 0, raf: 0, show: 0, showDone: 0, showErr: '', get: 0, getDone: 0, getErr: '', t0: performance.now() };
  setInterval(() => D.iv++, 100); const rf = () => { D.raf++; requestAnimationFrame(rf); }; requestAnimationFrame(rf);
  const sh = engine.show.bind(engine), gt = engine.get.bind(engine);
  engine.show = (...a) => { D.show++; const p = sh(...a); p.then(() => D.showDone++, e => { D.showErr = String(e?.message || e).slice(0, 60); }); return p; };
  engine.get = id => { const had = !!engine.built[id]; const p = Promise.resolve(gt(id)); if (!had) { D.get++; p.then(() => D.getDone++, e => { D.getErr = String(e?.message || e).slice(0, 60); }); } return p; };
  const box = document.createElement('pre'); box.style.cssText = 'position:fixed;left:4px;top:4px;z-index:99999;margin:0;padding:4px 6px;font:11px/1.35 monospace;background:rgba(0,0,0,.72);color:#fff;pointer-events:none;white-space:pre-wrap;max-width:70vw';
  const where = c => c ? `${c.parentNode?.className || '-'} ${c.isConnected ? 'on' : 'off'} ${c.width}x${c.height}` : '-';
  setInterval(() => { if (!box.isConnected) document.body.appendChild(box);
    box.textContent = `t ${((performance.now() - D.t0) / 1000).toFixed(1)}s iv100ms ${D.iv} raf ${D.raf}
show ${D.show}/${D.showDone} ${D.showErr}
get ${D.get}/${D.getDone} ${D.getErr}
built ${Object.keys(engine.built).join(',')}
running ${engine.running} cur ${!!engine.cur} lastF ${engine.lastF}
view ${where(engine.view)}
gl ${where(engine.canvas)}
vis ${document.visibilityState} ver ${VERSION}`; }, 500);
}

// ---- オフライン（Service Worker） ----
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  // 2026-12-04 くりた「外で使ったら、めちゃくちゃ起動に時間がかかった。起動してから毎回ダウンロードしているようなら、やめてほしい」：
  //   起動は、いまスマホにある版でそのまま。新しい版があっても、起動のとちゅうで画面を読みなおさない（前は「新しい版にしました」と出して読みなおし、そこでネットを待っていた）。
  //   新しい版は、起動のあと・アプリに戻ったときに、SW に頼んで裏でそろえておくだけ。切りかわるのは、次にアプリを開いたとき（sw.js の stage・promote）
  const SW = navigator.serviceWorker;
  SW.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
  let checked = 0, stale = false;
  const check = () => { if (Date.now() - checked < 5 * 60e3) return; checked = Date.now(); SW.ready.then(reg => (SW.controller || reg.active)?.postMessage({ type: 'check' })).catch(() => {}); };
  SW.addEventListener('message', e => { if (e.data?.type === 'promoted') stale = true; });   // 別のタブが新しい版に切りかえた：このタブは前の版のコードのまま
  setTimeout(check, 4000);   // 起動のじゃまをしないように、少し待ってから
  document.addEventListener('visibilitychange', () => { if (document.visibilityState !== 'visible') return; if (stale) location.reload(); else check(); });
  // 古い版の保存を消す（2026-12-02 アンドロイド版で 0.10.378〜380 が残っていた。sw.js の activate で消しきれないとき：入れる途中で止まった版や、消したあとに古い SW が書いた物）。
  //   この画面の版より古い物だけ消す（新しい SW の保存は消さない）
  const vnum = v => (v.match(/(\d+)\.(\d+)\.(\d+)/) || []).slice(1).reduce((a, n) => a * 1000 + +n, 0), mine = vnum(VERSION);
  setTimeout(() => caches?.keys().then(ks => ks.filter(k => k.startsWith('tabiquest-v') && vnum(k) && vnum(k) < mine).forEach(k => caches.delete(k))).catch(() => {}), 8000);
}

persist();
if (!location.hash) history.replaceState(null, '', '#/home');   // 開いたときはホーム
route();
