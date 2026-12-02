# タビクエ アンドロイド版（Capacitor 7）

- 中身は公開サイト https://tai1992srw-oss.github.io/tabiquest/?app を読みこむ（capacitor.config.json の server.url）。?app ＝デバッグ2版の新しいキャラ・服を使い、デバッグの機能は出さない（app/js/chara2.js の DEBUG2。2026-12-02 くりた）。セーブは通常版。
  → main に公開すれば、アプリを入れ直さなくても反映される。一度開いた所は service worker で電波なしでも動く。
- app/ のコードはさわらない。ここにあるのは「つつみ」だけ。
- 位置情報：確かめるときに1回だけ取る（いまの geo.js のまま）。権限は AndroidManifest.xml に書いてある。後ろでは取らない。
- カメラ：実写（`#/jissha`）で、画面にカメラを映すために使う（音は使わない）。権限は AndroidManifest.xml に書いてある。2026-12-02 の夜に足した。これより前の APK では、アプリの中でカメラがひらけず、「カメラが使えません」の画面になる（ブラウザ版はひらける）。
- 画面の上下のバーは、Web 側に食いこませない（adjustMarginsForEdgeToEdge: force）。バーの色は #0B0E22。
- セーブはアプリの中に別にある（Chrome のブラウザ版とは別）。

## APK を作る

```powershell
cd android-app
npx cap sync android
cd android
$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"   # Java 21 が要る
.\gradlew.bat assembleDebug
```

フォルダ名に日本語があるので、gradle.properties に android.overridePathCheck=true を入れてある。

できる物：`android/app/build/outputs/apk/debug/app-debug.apk`（デバッグの鍵で署名。パスワードなし）

アプリの見た目（アイコン・名前・権限）を変えたときだけ作り直す。ゲームの中身は main への公開で変わる。
同じ PC のデバッグの鍵（%USERPROFILE%\.android\debug.keystore）で作れば、上から入れ直してもセーブは消えない。
