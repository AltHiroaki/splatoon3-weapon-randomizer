/**
 * @fileoverview みんなで選出モード用のJavaScriptファイル。
 * 複数人（デフォルト8人）分のブキを一括ランダム選出します。
 * 名前の編集、人数の増減、重複なし選出、結果の一括コピーに対応。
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
 * 全ブキを { name, category } の形にまとめたフラットな配列。
 * @constant
 * @type {Array<{name: string, category: string}>}
 */
const ALL_WEAPONS = Object.entries(WEAPON_DATA).flatMap(
	([category, list]) => list.map(name => ({ name, category }))
);

/**
 * 全ブキ種（カテゴリ）名のリスト。
 * @constant
 * @type {string[]}
 */
const CATEGORIES = Object.keys(WEAPON_DATA);

/** 人数の下限・上限・初期値 */
const MIN_PLAYERS = 1;
const MAX_PLAYERS = 16;
const DEFAULT_PLAYERS = 8;

/** 設定保存用のlocalStorageキー */
const STORAGE_KEY = 'splatoon3-party-settings-v1';

// ==========================================
// 状態
// ==========================================

/**
 * プレイヤーの状態リスト。
 * categoriesは選出対象にするブキ種名の配列（空 = 全ブキ対象）。
 * @type {Array<{name: string, weapon: string|null, category: string|null, categories: string[]}>}
 */
let players = [];

/** 選出アニメーション中かどうか */
let isRolling = false;

let copyStatusTimer = null;

// ==========================================
// ヘルパー関数
// ==========================================

/**
 * 指定された配列からランダムな要素を1つ返す。
 * @param {Array} array - 選択元の配列
 * @returns {*} ランダムに選ばれた要素
 */
function getRandomItem(array) {
	const index = Math.floor(Math.random() * array.length);
	return array[index];
}

/**
 * 配列をシャッフルした新しい配列を返す（Fisher–Yates法）。
 * @param {Array} array - 元の配列
 * @returns {Array} シャッフル済みの新しい配列
 */
function shuffled(array) {
	const result = array.slice();
	for (let i = result.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[result[i], result[j]] = [result[j], result[i]];
	}
	return result;
}

/**
 * n人目のデフォルト名を返す。
 * @param {number} index - 0始まりのプレイヤー番号
 * @returns {string} デフォルト名
 */
function defaultName(index) {
	return `プレイヤー${index + 1}`;
}

/**
 * ブキ名から画像パス用のファイル名を作る（先頭のドットを削除）。
 * @param {string} weapon - ブキ名
 * @returns {string} ファイル名
 */
function weaponFilename(weapon) {
	return weapon.startsWith('.') ? weapon.substring(1) : weapon;
}

/**
 * プレイヤーの絞り込み設定に応じた選出対象ブキのリストを返す。
 * ブキ種が1つも選ばれていない場合は全ブキを対象にする。
 * @param {{categories: string[]}} player - プレイヤー
 * @returns {Array<{name: string, category: string}>} 選出対象のブキリスト
 */
function getPlayerPool(player) {
	if (!player.categories || player.categories.length === 0) {
		return ALL_WEAPONS;
	}
	const enabled = new Set(player.categories);
	const pool = ALL_WEAPONS.filter(w => enabled.has(w.category));
	return pool.length > 0 ? pool : ALL_WEAPONS;
}

// ==========================================
// 設定の保存・復元
// ==========================================

/**
 * 現在の人数・名前・重複設定をlocalStorageへ保存する。
 */
function saveSettings() {
	try {
		const noDup = document.getElementById('no-duplicate')?.checked ?? true;
		const data = {
			names: players.map(p => p.name),
			categories: players.map(p => p.categories),
			noDuplicate: noDup
		};
		localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
	} catch (e) {
		// プライベートブラウズ等で保存できなくても動作は継続する
	}
}

/**
 * localStorageから設定を復元してプレイヤーリストを初期化する。
 */
function loadSettings() {
	let names = null;
	let savedCategories = null;
	let noDuplicate = true;
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (raw) {
			const data = JSON.parse(raw);
			if (Array.isArray(data.names) && data.names.length >= MIN_PLAYERS) {
				names = data.names.slice(0, MAX_PLAYERS).map((n, i) => {
					return (typeof n === 'string' && n.trim() !== '') ? n : defaultName(i);
				});
			}
			if (Array.isArray(data.categories)) {
				savedCategories = data.categories;
			}
			if (typeof data.noDuplicate === 'boolean') {
				noDuplicate = data.noDuplicate;
			}
		}
	} catch (e) {
		// 壊れたデータは無視して初期値を使う
	}

	if (!names) {
		names = [];
		for (let i = 0; i < DEFAULT_PLAYERS; i++) {
			names.push(defaultName(i));
		}
	}

	players = names.map((name, i) => {
		let categories = CATEGORIES.slice();
		const saved = savedCategories?.[i];
		if (Array.isArray(saved)) {
			categories = saved.filter(c => CATEGORIES.includes(c));
		}
		return { name, weapon: null, category: null, categories };
	});

	const noDupEl = document.getElementById('no-duplicate');
	if (noDupEl) noDupEl.checked = noDuplicate;
}

// ==========================================
// UI更新
// ==========================================

/**
 * カードにブキ画像を読み込む。PNG→WebPのフォールバック付き。
 * @param {HTMLImageElement} imageEl - 対象のimg要素
 * @param {string|null} weapon - ブキ名（nullなら非表示）
 */
function setCardImage(imageEl, weapon) {
	if (!imageEl) return;
	if (!weapon) {
		imageEl.style.display = 'none';
		return;
	}
	const filename = weaponFilename(weapon);
	imageEl.style.display = 'block';
	imageEl.onerror = function () {
		if (this.src.endsWith('.png')) {
			this.src = 'images/' + filename + '.webp';
		} else {
			this.style.display = 'none';
		}
	};
	imageEl.src = 'images/' + filename + '.png';
}

/**
 * カードへ選出結果を反映する。
 * @param {HTMLElement} card - カード要素
 * @param {{name: string, weapon: string|null, category: string|null}} player - プレイヤー
 */
function applyResultToCard(card, player) {
	const weaponEl = card.querySelector('.player-weapon-name');
	const categoryEl = card.querySelector('.player-weapon-category');
	const imageEl = card.querySelector('.player-weapon-image');

	if (weaponEl) weaponEl.textContent = player.weapon || '???';
	if (categoryEl) categoryEl.textContent = player.category || '';
	setCardImage(imageEl, player.weapon);

	if (player.weapon) {
		card.classList.add('has-result');
	} else {
		card.classList.remove('has-result');
	}
}

/**
 * 人数表示と増減ボタンの状態を更新する。
 */
function updateCountControls() {
	const countEl = document.getElementById('player-count');
	const minusBtn = document.getElementById('player-minus');
	const plusBtn = document.getElementById('player-plus');

	if (countEl) countEl.textContent = `${players.length}人`;
	if (minusBtn) minusBtn.disabled = players.length <= MIN_PLAYERS;
	if (plusBtn) plusBtn.disabled = players.length >= MAX_PLAYERS;
}

/**
 * コピー用ボタンの有効/無効を切り替える。
 */
function updateCopyButtonState() {
	const copyBtn = document.getElementById('copy-all-button');
	if (!copyBtn) return;
	const hasResult = players.some(p => p.weapon);
	copyBtn.disabled = isRolling || !hasResult;
}

/**
 * プレイヤーカードを全て作り直す。
 */
function renderPlayers() {
	const grid = document.getElementById('party-grid');
	if (!grid) return;
	grid.innerHTML = '';

	players.forEach((player, index) => {
		const card = document.createElement('div');
		card.className = 'player-card';

		// ヘッダー（名前入力 + 削除ボタン）
		const header = document.createElement('div');
		header.className = 'player-card-header';

		const nameInput = document.createElement('input');
		nameInput.type = 'text';
		nameInput.className = 'player-name';
		nameInput.value = player.name;
		nameInput.maxLength = 20;
		nameInput.placeholder = defaultName(index);
		nameInput.setAttribute('aria-label', `${index + 1}人目の名前`);
		nameInput.addEventListener('input', () => {
			players[index].name = nameInput.value;
			// 絞り込みセクションの名前表示も連動させる
			const filterNameEl = document.querySelectorAll('#player-filter-list .filter-row-name')[index];
			if (filterNameEl) filterNameEl.textContent = nameInput.value.trim() || defaultName(index);
			saveSettings();
		});
		header.appendChild(nameInput);

		if (players.length > MIN_PLAYERS) {
			const removeBtn = document.createElement('button');
			removeBtn.className = 'player-remove';
			removeBtn.textContent = '✕';
			removeBtn.title = 'このプレイヤーを削除';
			removeBtn.setAttribute('aria-label', `${player.name || defaultName(index)}を削除`);
			removeBtn.addEventListener('click', () => removePlayer(index));
			header.appendChild(removeBtn);
		}

		card.appendChild(header);

		// 結果表示部
		const imageEl = document.createElement('img');
		imageEl.className = 'player-weapon-image';
		imageEl.alt = 'ブキ画像';
		card.appendChild(imageEl);

		const weaponEl = document.createElement('div');
		weaponEl.className = 'player-weapon-name';
		card.appendChild(weaponEl);

		const categoryEl = document.createElement('div');
		categoryEl.className = 'player-weapon-category';
		card.appendChild(categoryEl);

		// 個別引き直しボタン
		const rerollBtn = document.createElement('button');
		rerollBtn.className = 'player-reroll';
		rerollBtn.textContent = 'この人だけ引き直す';
		rerollBtn.addEventListener('click', () => rerollPlayer(index));
		card.appendChild(rerollBtn);

		applyResultToCard(card, player);
		grid.appendChild(card);
	});

	updateCountControls();
	updateCopyButtonState();
	renderFilterSection();
}

/**
 * ブキ種チップ（ボタン）を1つ作る。
 * @param {string} category - ブキ種名
 * @param {'on'|'off'|'partial'} state - 表示状態
 * @param {Function} onClick - クリック時の処理
 * @returns {HTMLButtonElement} 生成したボタン
 */
function createCategoryChip(category, state, onClick) {
	const chip = document.createElement('button');
	chip.type = 'button';
	chip.className = 'category-chip';
	chip.textContent = category;
	if (state === 'on') chip.classList.add('on');
	if (state === 'partial') chip.classList.add('partial');
	chip.addEventListener('click', onClick);
	return chip;
}

/**
 * プレイヤーの絞り込み設定でブキ種のON/OFFを切り替える。
 * @param {number} index - プレイヤーの位置
 * @param {string} category - ブキ種名
 */
function toggleCategoryForPlayer(index, category) {
	const player = players[index];
	if (player.categories.includes(category)) {
		player.categories = player.categories.filter(c => c !== category);
	} else {
		player.categories.push(category);
	}
	renderFilterSection();
	saveSettings();
}

/**
 * 全員分の絞り込み設定でブキ種のON/OFFを一括で切り替える。
 * 全員ONのブキ種は全員OFFに、それ以外は全員ONにする。
 * @param {string} category - ブキ種名
 */
function toggleCategoryForAll(category) {
	const allOn = players.every(p => p.categories.includes(category));
	players.forEach(p => {
		if (allOn) {
			p.categories = p.categories.filter(c => c !== category);
		} else if (!p.categories.includes(category)) {
			p.categories.push(category);
		}
	});
	renderFilterSection();
	saveSettings();
}

/**
 * 全員の絞り込みを全ブキ種ONに戻す。
 */
function resetAllFilters() {
	players.forEach(p => {
		p.categories = CATEGORIES.slice();
	});
	renderFilterSection();
	saveSettings();
}

/**
 * ブキ種絞り込みセクション（全員一括の行 + プレイヤーごとの行）を描画する。
 */
function renderFilterSection() {
	const bulkContainer = document.getElementById('bulk-filter-chips');
	const listContainer = document.getElementById('player-filter-list');
	if (!bulkContainer || !listContainer) return;

	// 全員一括の行
	bulkContainer.innerHTML = '';
	CATEGORIES.forEach(category => {
		const onCount = players.filter(p => p.categories.includes(category)).length;
		let state = 'off';
		if (onCount === players.length) state = 'on';
		else if (onCount > 0) state = 'partial';
		bulkContainer.appendChild(createCategoryChip(category, state, () => toggleCategoryForAll(category)));
	});

	const resetBtn = document.createElement('button');
	resetBtn.type = 'button';
	resetBtn.className = 'category-chip filter-reset-chip';
	resetBtn.textContent = 'ぜんぶON';
	resetBtn.addEventListener('click', resetAllFilters);
	bulkContainer.appendChild(resetBtn);

	// プレイヤーごとの行
	listContainer.innerHTML = '';
	players.forEach((player, index) => {
		const row = document.createElement('div');
		row.className = 'filter-row';

		const nameEl = document.createElement('div');
		nameEl.className = 'filter-row-name';
		nameEl.textContent = player.name.trim() || defaultName(index);
		row.appendChild(nameEl);

		const chips = document.createElement('div');
		chips.className = 'filter-chips';
		CATEGORIES.forEach(category => {
			const state = player.categories.includes(category) ? 'on' : 'off';
			chips.appendChild(createCategoryChip(category, state, () => toggleCategoryForPlayer(index, category)));
		});
		row.appendChild(chips);

		listContainer.appendChild(row);
	});
}

/**
 * コピー処理の結果メッセージを表示する。
 * @param {string} message - 表示する文言
 */
function setCopyStatus(message) {
	const statusEl = document.getElementById('party-copy-status');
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

// ==========================================
// プレイヤー操作
// ==========================================

/**
 * プレイヤーを1人追加する。
 */
function addPlayer() {
	if (isRolling || players.length >= MAX_PLAYERS) return;
	players.push({ name: defaultName(players.length), weapon: null, category: null, categories: CATEGORIES.slice() });
	renderPlayers();
	saveSettings();
}

/**
 * 末尾のプレイヤーを1人減らす。
 */
function removeLastPlayer() {
	if (isRolling || players.length <= MIN_PLAYERS) return;
	players.pop();
	renderPlayers();
	saveSettings();
}

/**
 * 指定したプレイヤーを削除する。
 * @param {number} index - 削除するプレイヤーの位置
 */
function removePlayer(index) {
	if (isRolling || players.length <= MIN_PLAYERS) return;
	players.splice(index, 1);
	renderPlayers();
	saveSettings();
}

// ==========================================
// 選出処理
// ==========================================

/**
 * 1枚のカードでルーレット演出を行い、最後に結果を表示する。
 * @param {HTMLElement} card - 対象カード
 * @param {number} index - プレイヤー番号
 * @param {{name: string, category: string}} result - 確定した選出結果
 * @param {number} duration - 演出時間（ミリ秒）
 * @param {Function} onDone - 完了時に呼ぶコールバック
 */
function animateCard(card, index, result, duration, onDone) {
	const weaponEl = card.querySelector('.player-weapon-name');
	card.classList.add('rolling');
	card.classList.remove('has-result');

	const animationPool = getPlayerPool(players[index]);
	const timer = setInterval(() => {
		if (weaponEl) weaponEl.textContent = getRandomItem(animationPool).name;
	}, 60);

	setTimeout(() => {
		clearInterval(timer);
		players[index].weapon = result.name;
		players[index].category = result.category;
		card.classList.remove('rolling');
		applyResultToCard(card, players[index]);
		onDone();
	}, duration);
}

/**
 * 全員分の選出結果を決定する。
 * 重複なし設定時は、選択肢の少ないプレイヤーから順に割り当てることで
 * できるだけ重複を避ける。どうしても足りない場合のみ重複を許す。
 * @param {boolean} noDup - 重複なし設定かどうか
 * @returns {Array<{name: string, category: string}>} プレイヤー順の選出結果
 */
function decidePartyResults(noDup) {
	const pools = players.map(getPlayerPool);

	if (!noDup) {
		return pools.map(pool => getRandomItem(pool));
	}

	const results = new Array(players.length);
	const used = new Set();

	// 選択肢が少ない人から先に決める（絞り込みが狭い人が溢れないように）
	const order = players.map((_, i) => i).sort((a, b) => pools[a].length - pools[b].length);

	order.forEach(index => {
		let available = pools[index].filter(w => !used.has(w.name));
		if (available.length === 0) {
			// 候補が尽きた場合はやむを得ず重複を許す
			available = pools[index];
		}
		const pick = getRandomItem(available);
		used.add(pick.name);
		results[index] = pick;
	});

	return results;
}

/**
 * 「全員分のブキを選出！」ボタンの処理。
 * 重複なし設定に応じて全員分のブキを決め、順番に演出付きで表示する。
 */
function rollAll() {
	if (isRolling || players.length === 0) return;

	const noDup = document.getElementById('no-duplicate')?.checked ?? true;

	// 先に全員分の結果を確定させる（各自の絞り込み設定を反映）
	const results = decidePartyResults(noDup);

	const cards = document.querySelectorAll('#party-grid .player-card');
	if (cards.length !== players.length) return;

	isRolling = true;
	const rollBtn = document.getElementById('roll-all-button');
	if (rollBtn) rollBtn.disabled = true;
	updateCopyButtonState();
	setCopyStatus('');

	let finished = 0;
	players.forEach((_, index) => {
		// 上のカードから順に結果が確定していく演出
		const duration = 500 + index * 120;
		animateCard(cards[index], index, results[index], duration, () => {
			finished++;
			if (finished === players.length) {
				isRolling = false;
				if (rollBtn) rollBtn.disabled = false;
				updateCopyButtonState();
			}
		});
	});
}

/**
 * 指定したプレイヤーのブキだけ引き直す。
 * 重複なし設定時は、他の人が使用中のブキを除いて抽選する。
 * @param {number} index - 引き直すプレイヤーの位置
 */
function rerollPlayer(index) {
	if (isRolling) return;

	const noDup = document.getElementById('no-duplicate')?.checked ?? true;
	const basePool = getPlayerPool(players[index]);
	let pool = basePool;

	const used = new Set(players.filter((p, i) => i !== index && p.weapon).map(p => p.weapon));
	// 引き直し前の自分のブキも除いて、必ず違うブキになるようにする
	if (players[index].weapon) used.add(players[index].weapon);

	if (noDup) {
		pool = basePool.filter(w => !used.has(w.name));
	} else if (players[index].weapon) {
		pool = basePool.filter(w => w.name !== players[index].weapon);
	}
	if (pool.length === 0) pool = basePool;

	const cards = document.querySelectorAll('#party-grid .player-card');
	const card = cards[index];
	if (!card) return;

	isRolling = true;
	const rollBtn = document.getElementById('roll-all-button');
	if (rollBtn) rollBtn.disabled = true;
	updateCopyButtonState();

	animateCard(card, index, getRandomItem(pool), 500, () => {
		isRolling = false;
		if (rollBtn) rollBtn.disabled = false;
		updateCopyButtonState();
	});
}

// ==========================================
// コピー処理
// ==========================================

/**
 * 全員分の選出結果をコピー用テキストにまとめる。
 * @returns {string|null} コピーするテキスト。結果がなければnull
 */
function getPartyResultText() {
	const lines = players
		.filter(p => p.weapon)
		.map((p, i) => {
			const name = p.name.trim() || defaultName(players.indexOf(p));
			return `${name}：${p.weapon}`;
		});

	if (lines.length === 0) return null;
	return `【スプラトゥーン3 ブキ選出結果】\n${lines.join('\n')}`;
}

/**
 * 選出結果をクリップボードへコピーする。
 */
async function copyPartyResult() {
	const text = getPartyResultText();
	if (!text) {
		setCopyStatus('先にブキを選出してください');
		return;
	}

	try {
		if (navigator.clipboard?.writeText) {
			await navigator.clipboard.writeText(text);
			setCopyStatus(`${players.filter(p => p.weapon).length}人分の結果をコピーしました`);
		} else {
			setCopyStatus('このブラウザではコピーできません');
		}
	} catch (error) {
		console.error(error);
		setCopyStatus('コピーできませんでした');
	}
}

// ==========================================
// 初期化
// ==========================================

/**
 * 初期化処理。設定の復元、UI生成、イベント登録を行う。
 */
function init() {
	loadSettings();
	renderPlayers();

	document.getElementById('player-plus')?.addEventListener('click', addPlayer);
	document.getElementById('player-minus')?.addEventListener('click', removeLastPlayer);
	document.getElementById('roll-all-button')?.addEventListener('click', rollAll);
	document.getElementById('copy-all-button')?.addEventListener('click', copyPartyResult);
	document.getElementById('no-duplicate')?.addEventListener('change', saveSettings);
}

document.addEventListener('DOMContentLoaded', init);
