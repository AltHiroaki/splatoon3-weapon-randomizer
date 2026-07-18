/**
 * @fileoverview かんたん選出モード用のJavaScriptファイル。
 * ラジオボタンによるブキ種選択と、ランダム選出機能を提供します。
 */

// ==========================================
// 定数・データ定義
// ==========================================

/**
 * ブキカテゴリーとブキ一覧のデータオブジェクト。
 * キーがカテゴリ名、値がブキ名の配列。
 * @constant
 * @type {Object.<string, string[]>}
 */
const WEAPON_DATA = {
	'シューター': [
		'.52ガロン', '.52ガロンデコ', '.96ガロン', '.96ガロンデコ', '.96ガロン爪',
		'H3リールガン', 'H3リールガンD', 'H3リールガンSNAK', 'L3リールガン', 'L3リールガンD', 'L3リールガン箔',
		'N-ZAP85', 'N-ZAP89', 'シャープマーカー', 'シャープマーカーネオ', 'シャープマーカーGECK',
		'ジェットスイーパー', 'ジェットスイーパーカスタム', 'ジェットスイーパーCOBR',
		'スペースシューター', 'スペースシューターコラボ', 'スプラシューター', 'スプラシューターコラボ', 'スプラシューター煌',
		'ヒーローシューター レプリカ', 'オクタシューター レプリカ', 'オーダーシューター レプリカ',
		'プライムシューター', 'プライムシューターコラボ', 'プライムシューターFRZN',
		'プロモデラーMG', 'プロモデラーRG', 'プロモデラー彩', 'ボールドマーカー', 'ボールドマーカーネオ',
		'ボトルガイザー', 'ボトルガイザーフォイル', 'わかばシューター', 'もみじシューター'
	],
	'ローラー': [
		'ヴァリアブルローラー', 'ヴァリアブルローラーフォイル', 'オーダーローラー レプリカ',
		'カーボンローラー', 'カーボンローラーデコ', 'カーボンローラーANGL', 'スプラローラー', 'スプラローラーコラボ',
		'ダイナモローラー', 'ダイナモローラーテスラ', 'ダイナモローラー冥', 'ワイドローラー', 'ワイドローラーコラボ', 'ワイドローラー惑'
	],
	'チャージャー': [
		'14式竹筒銃・甲', '14式竹筒銃・乙', '4Kスコープ', '4Kスコープカスタム', 'R-PEN／5H', 'R-PEN／5B',
		'オーダーチャージャー レプリカ', 'スクイックリンα', 'スクイックリンβ', 'スプラチャージャー', 'スプラチャージャーコラボ', 'スプラチャージャーFRST',
		'スプラスコープ', 'スプラスコープコラボ', 'スプラスコープFRST', 'ソイチューバー', 'ソイチューバーカスタム', 'リッター4K', 'リッター4Kカスタム'
	],
	'スロッシャー': [
		'エクスプロッシャー', 'エクスプロッシャーカスタム', 'オーダースロッシャー レプリカ', 'オーバーフロッシャー', 'オーバーフロッシャーデコ',
		'スクリュースロッシャー', 'スクリュースロッシャーネオ', 'バケットスロッシャー', 'バケットスロッシャーデコ',
		'ヒッセン', 'ヒッセン・ヒュー', 'ヒッセンASH', 'モップリン', 'モップリンD', 'モップリン角'
	],
	'スピナー': [
		'イグザミナー', 'イグザミナー・ヒュー', 'オーダースピナー レプリカ', 'クーゲルシュライバー', 'クーゲルシュライバー・ヒュー',
		'スプラスピナー', 'スプラスピナーコラボ', 'スプラスピナーPYTN', 'ノーチラス47', 'ノーチラス79',
		'ハイドラント', 'ハイドラントカスタム', 'ハイドラント圧', 'バレルスピナー', 'バレルスピナーデコ'
	],
	'マニューバー': [
		'オーダーマニューバー レプリカ', 'ガエンFF', 'ガエンFFカスタム', 'クアッドホッパーブラック', 'クアッドホッパーホワイト',
		'ケルビン525', 'ケルビン525デコ', 'スパッタリー', 'スパッタリー・ヒュー', 'スパッタリーOWL',
		'スプラマニューバー', 'スプラマニューバーコラボ', 'スプラマニューバー耀', 'デュアルスイーパー', 'デュアルスイーパーカスタム', 'デュアルスイーパー蹄'
	],
	'シェルター': [
		'24式張替傘・甲', '24式張替傘・乙', 'オーダーシェルター レプリカ', 'キャンピングシェルター', 'キャンピングシェルターソレーラ', 'キャンピングシェルターCREM',
		'スパイガジェット', 'スパイガジェットソレーラ', 'スパイガジェット繚', 'パラシェルター', 'パラシェルターソレーラ'
	],
	'ブラスター': [
		'Rブラスターエリート', 'Rブラスターエリートデコ', 'RブラスターエリートWNTR', 'S-BLAST92', 'S-BLAST91', 'オーダーブラスター レプリカ',
		'クラッシュブラスター', 'クラッシュブラスターネオ', 'ノヴァブラスター', 'ノヴァブラスターネオ',
		'ホットブラスター', 'ホットブラスターカスタム', 'ホットブラスター艶', 'ラピッドブラスター', 'ラピッドブラスターデコ', 'ロングブラスター', 'ロングブラスターカスタム'
	],
	'フデ': [
		'オーダーブラシ レプリカ', 'パブロ', 'パブロ・ヒュー', 'フィンセント', 'フィンセント・ヒュー', 'フィンセントBRNZ', 'ホクサイ', 'ホクサイ・ヒュー', 'ホクサイ彗'
	],
	'ストリンガー': [
		'LACT-450', 'LACT-450デコ', 'LACT-450MILK', 'オーダーストリンガー レプリカ', 'トライストリンガー', 'トライストリンガーコラボ', 'トライストリンガー燈',
		'フルイドV', 'フルイドVカスタム'
	],
	'ワイパー': [
		'オーダーワイパー レプリカ', 'ジムワイパー', 'ジムワイパー・ヒュー', 'ジムワイパー封', 'デンタルワイパーミント', 'デンタルワイパースミ',
		'ドライブワイパー', 'ドライブワイパーデコ', 'ドライブワイパーRUST'
	]
};

/**
 * DOM要素のID定数
 * @constant
 * @type {Object.<string, string>}
 */
const DOM_ID = {
	CATEGORY_DISPLAY: 'result-category',
	WEAPON_DISPLAY: 'result-weapon',
	RADIO_CONTAINER: 'radio-container',
	ROLL_BUTTON: 'roll-button',
	COPY_BUTTON: 'copy-result-button',
	COPY_STATUS: 'copy-status'
};

/**
 * 全選択時のモード定義
 * ALL_FLAT: ブキ数に比例して抽選（シューターが出やすい）
 * ALL_CATEGORY: まずカテゴリを選んでから抽選（ブキ種ごとの確率は平等）
 * @constant
 * @type {string}
 */
const MODE_ALL_FLAT = 'ALL_FLAT';
const MODE_ALL_CATEGORY = 'ALL_CATEGORY';
let copyStatusTimer = null;
let isRolling = false;


// ==========================================
// 関数定義
// ==========================================

/**
 * 指定された配列からランダムな要素を1つ返す。
 * @param {string[]} array - 選択元の配列
 * @returns {string} ランダムに選ばれた要素
 */
function getRandomItem(array) {
	const index = Math.floor(Math.random() * array.length);
	return array[index];
}

/**
 * 結果表示エリアでルーレット演出を行い、終了後に本抽選を実行する。
 * 演出中はボタンを無効化し、結果エリアが見えるようスクロールする。
 * @param {string[]} pool - 演出中に表示するブキ名の候補
 * @param {Function} onFinish - 演出終了後に呼ぶ本抽選処理
 */
function runRollAnimation(pool, onFinish) {
	const weaponEl = document.getElementById(DOM_ID.WEAPON_DISPLAY);
	const resultArea = document.getElementById('result-area');
	const rollBtn = document.getElementById(DOM_ID.ROLL_BUTTON);

	if (!weaponEl || pool.length === 0) {
		onFinish();
		return;
	}

	isRolling = true;
	if (rollBtn) rollBtn.disabled = true;
	updateCopyButtonState(false);
	weaponEl.classList.add('rolling');
	if (resultArea) {
		resultArea.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
	}

	const timer = setInterval(() => {
		weaponEl.textContent = getRandomItem(pool);
	}, 60);

	setTimeout(() => {
		clearInterval(timer);
		weaponEl.classList.remove('rolling');
		isRolling = false;
		if (rollBtn) rollBtn.disabled = false;
		onFinish();

		// 結果確定時のポップ演出
		if (resultArea) {
			resultArea.classList.remove('pop');
			void resultArea.offsetWidth;
			resultArea.classList.add('pop');
		}
	}, 700);
}

/**
 * 選出結果を画面に表示する。画像の読み込み処理も含む。
 * @param {string} category - カテゴリ名
 * @param {string} weapon - ブキ名
 */
function displayResult(category, weapon) {
	const categoryEl = document.getElementById(DOM_ID.CATEGORY_DISPLAY);
	const weaponEl = document.getElementById(DOM_ID.WEAPON_DISPLAY);
	const imageEl = document.getElementById('weapon-image');

	if (categoryEl) categoryEl.textContent = category;
	if (weaponEl) weaponEl.textContent = weapon;

	if (imageEl) {
		imageEl.style.display = 'inline-block';

		// ファイル名用に整形（先頭のドットを削除）
		let filename = weapon;
		if (filename.startsWith('.')) {
			filename = filename.substring(1);
		}

		// 画像読み込みエラー時のフォールバック処理
		imageEl.onerror = function () {
			if (this.src.endsWith('.png')) {
				// PNGがダメならWebPを試す
				this.src = 'images/' + filename + '.webp';
			} else {
				// 両方ダメなら非表示
				this.style.display = 'none';
				console.log('画像が見つかりませんでした: ' + weapon);
			}
		};

		// まずはPNGを読み込む
		imageEl.src = 'images/' + filename + '.png';
	}

	updateCopyButtonState(true);
	setCopyStatus('');
}

/**
 * コピー用ボタンの有効/無効を切り替える。
 * @param {boolean} enabled - 有効にするかどうか
 */
function updateCopyButtonState(enabled) {
	const copyBtn = document.getElementById(DOM_ID.COPY_BUTTON);
	if (copyBtn) {
		copyBtn.disabled = !enabled;
	}
}

/**
 * コピー処理の結果メッセージを表示する。
 * @param {string} message - 表示する文言
 */
function setCopyStatus(message) {
	const statusEl = document.getElementById(DOM_ID.COPY_STATUS);
	if (!statusEl) return;

	statusEl.textContent = message;
	if (copyStatusTimer) {
		clearTimeout(copyStatusTimer);
	}
	if (message) {
		copyStatusTimer = setTimeout(() => {
			statusEl.textContent = '';
		}, 2500);
	}
}

/**
 * クリップボードへ渡す結果テキストを作る。
 * @returns {string|null} コピーするテキスト
 */
function getResultText() {
	const category = document.getElementById(DOM_ID.CATEGORY_DISPLAY)?.textContent.trim();
	const weapon = document.getElementById(DOM_ID.WEAPON_DISPLAY)?.textContent.trim();

	if (!weapon || weapon === '???') {
		return null;
	}
	return `スプラトゥーン3 ブキ選出メーカー\n${category}\n${weapon}`;
}

/**
 * 表示中のブキ画像をPNGのBlobに変換する。
 * @param {HTMLImageElement|null} imageEl - 結果画像
 * @returns {Promise<Blob|null>} 画像がない場合はnull
 */
function getWeaponImageBlob(imageEl) {
	return new Promise((resolve, reject) => {
		if (!imageEl || imageEl.style.display === 'none' || !imageEl.currentSrc) {
			resolve(null);
			return;
		}
		if (!imageEl.complete || imageEl.naturalWidth === 0) {
			reject(new Error('画像がまだ読み込まれていません'));
			return;
		}

		const canvas = document.createElement('canvas');
		canvas.width = imageEl.naturalWidth;
		canvas.height = imageEl.naturalHeight;
		const context = canvas.getContext('2d');
		if (!context) {
			reject(new Error('画像をコピー用に変換できませんでした'));
			return;
		}
		context.drawImage(imageEl, 0, 0);
		canvas.toBlob(blob => {
			if (blob) {
				resolve(blob);
			} else {
				reject(new Error('画像をコピー用に変換できませんでした'));
			}
		}, 'image/png');
	});
}

/**
 * 選出結果のテキストと画像をクリップボードへコピーする。
 */
async function copyResultToClipboard() {
	const text = getResultText();
	if (!text) {
		setCopyStatus('先にブキを選出してください');
		return;
	}

	try {
		const imageEl = document.getElementById('weapon-image');
		const canCopyImage = imageEl && imageEl.style.display !== 'none' && imageEl.currentSrc && imageEl.complete && imageEl.naturalWidth > 0;
		if (navigator.clipboard?.write && window.ClipboardItem && canCopyImage) {
			await navigator.clipboard.write([
				new ClipboardItem({
					'text/plain': new Blob([text], { type: 'text/plain' }),
					'image/png': getWeaponImageBlob(imageEl)
				})
			]);
			setCopyStatus('画像とテキストをコピーしました');
			return;
		}

		if (navigator.clipboard?.writeText) {
			await navigator.clipboard.writeText(text);
			setCopyStatus('テキストをコピーしました');
			return;
		}

		setCopyStatus('このブラウザではコピーできません');
	} catch (error) {
		console.error(error);
		try {
			await navigator.clipboard.writeText(text);
			setCopyStatus('テキストをコピーしました');
		} catch (fallbackError) {
			console.error(fallbackError);
			setCopyStatus('コピーできませんでした');
		}
	}
}

/**
 * 指定されたカテゴリ内からランダムにブキを選出する。
 * @param {string} categoryKey - WEAPON_DATAのキー
 */
function pickWeaponByCategory(categoryKey) {
	const weaponList = WEAPON_DATA[categoryKey];
	if (!weaponList) return;
	const selectedWeapon = getRandomItem(weaponList);
	displayResult(categoryKey, selectedWeapon);
}

/**
 * 全ブキをフラットに並べてからランダム選出する。
 * ブキ数が多いカテゴリ（シューター等）が選ばれやすくなる。
 */
function pickWeaponFromAllFlat() {
	// 1. 全てのブキを1つの配列にまとめる
	let allWeapons = [];
	const categories = Object.keys(WEAPON_DATA);

	categories.forEach(cat => {
		allWeapons = allWeapons.concat(WEAPON_DATA[cat]);
	});

	// 2. その中からランダムに1つ選ぶ
	const selectedWeapon = getRandomItem(allWeapons);

	// 3. 表示用にカテゴリ名を逆引きする
	let foundCategory = '';
	for (const cat of categories) {
		if (WEAPON_DATA[cat].includes(selectedWeapon)) {
			foundCategory = cat;
			break;
		}
	}

	displayResult(foundCategory, selectedWeapon);
}

/**
 * カテゴリをまず抽選し、その中からブキを選出する。
 * ブキ数が少ないカテゴリも、多いカテゴリと同じ確率で選ばれる。
 */
function pickWeaponFromAllCategory() {
	const categories = Object.keys(WEAPON_DATA);
	const randomCategory = getRandomItem(categories);
	// 選ばれたカテゴリ内で再抽選
	pickWeaponByCategory(randomCategory);
}

/**
 * ラジオボタンUIを生成して配置する。
 */
function initRadioUI() {
	const container = document.getElementById(DOM_ID.RADIO_CONTAINER);
	if (!container) return;

	// 生成するボタンの定義リスト
	const options = [
		{ value: MODE_ALL_FLAT, label: '全ブキから (ブキ数に比例)', checked: true },
		{ value: MODE_ALL_CATEGORY, label: '全種から (種別は平等)', checked: false }
	];

	// 通常のカテゴリを追加
	Object.keys(WEAPON_DATA).forEach(cat => {
		options.push({ value: cat, label: cat, checked: false });
	});

	// ボタン生成ループ
	options.forEach((opt, index) => {
		const radioId = `radio-${index}`;

		const input = document.createElement('input');
		input.type = 'radio';
		input.name = 'weapon-category';
		input.value = opt.value;
		input.id = radioId;
		input.className = 'radio-input';
		if (opt.checked) input.checked = true;

		const label = document.createElement('label');
		label.htmlFor = radioId;
		label.className = 'radio-label';
		label.textContent = opt.label;

		container.appendChild(input);
		container.appendChild(label);
	});
}

/**
 * 「ブキを選出する！」ボタンクリック時のハンドラ。
 */
function onRollButtonClick() {
	if (isRolling) return;

	const checkedRadio = document.querySelector('input[name="weapon-category"]:checked');
	if (!checkedRadio) {
		alert('カテゴリが選択されていません');
		return;
	}
	const selectedValue = checkedRadio.value;

	// ルーレット演出用の候補と、演出後に実行する本抽選を決める
	let animationPool;
	let pick;
	if (selectedValue === MODE_ALL_FLAT) {
		// 全ブキ数比例モード
		animationPool = Object.values(WEAPON_DATA).flat();
		pick = pickWeaponFromAllFlat;
	} else if (selectedValue === MODE_ALL_CATEGORY) {
		// カテゴリ平等モード
		animationPool = Object.values(WEAPON_DATA).flat();
		pick = pickWeaponFromAllCategory;
	} else {
		// 通常のカテゴリ選択
		animationPool = WEAPON_DATA[selectedValue] || [];
		pick = () => pickWeaponByCategory(selectedValue);
	}

	runRollAnimation(animationPool, pick);
}

/**
 * 初期化処理。UI生成とイベント登録を行う。
 */
function init() {
	initRadioUI();
	const rollBtn = document.getElementById(DOM_ID.ROLL_BUTTON);
	if (rollBtn) {
		rollBtn.addEventListener('click', onRollButtonClick);
	}

	const copyBtn = document.getElementById(DOM_ID.COPY_BUTTON);
	if (copyBtn) {
		copyBtn.addEventListener('click', copyResultToClipboard);
	}
}

document.addEventListener('DOMContentLoaded', init);
