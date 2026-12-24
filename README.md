Github Pagesで公開中です！  
https://althiroaki.github.io/splatoon3-weapon-randomizer/  

こんにちは！  
なんか暇だったので作っときました。  
ぜひ触ってみてください！  

## ページ一覧

- [かんたん選出](https://althiroaki.github.io/splatoon3-weapon-randomizer/simple.html) … ブキ種を選んでワンタップでランダム選出
- [カスタム選出](https://althiroaki.github.io/splatoon3-weapon-randomizer/custom.html) … サブ・スペシャルでの絞り込みに対応
- [みんなで選出](https://althiroaki.github.io/splatoon3-weapon-randomizer/party.html) … 最大16人分をまとめて選出。名前の編集・人数の増減・結果の一括コピーに対応

## ファイル構成

- `weapons.js` … 全ページ共通のブキ一覧
- `script_simple.js` / `script_custom.js` / `script_party.js` … 各ページの処理
- `images/` … ブキ画像（ファイル名はブキ名。先頭の `.` は除く）

### ブキを追加するとき

1. `weapons.js` の `WEAPON_DATA` にブキ名を追加する
2. `script_custom.js` の `WEAPON_SPECS` にサブとスペシャルを追加する
3. `images/` に同じ名前の画像（`.png` または `.webp`）を置く
