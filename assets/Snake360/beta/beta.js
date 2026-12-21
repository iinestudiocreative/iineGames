// Enable only after the reviewed closed track includes the corrected build
// and Google Play grants access to snake360-beta@googlegroups.com.
const closedTestOpen = false;
const enrollmentUrl = 'https://play.google.com/apps/testing/com.iinegame.snake360';

// The French copy lives in the HTML so the invitation also works without scripts.
const messages = {
  "fr": {
    "feedbackBody": "Mon avis sur Snake360\n\nCe que j’ai essayé\n\nCe qui m’a plu ou gêné\n\nEn cas de bug, comment le reproduire",
    "groupLead": "Rejoins le groupe avec ton compte Play Store. Reviens ici, puis confirme ta participation sur Google Play pour installer le jeu.",
    "groupPlay": "2. Télécharger sur Google Play",
    "inviteBody": "Bonjour, je souhaite tester Snake360 sur Android. Pouvez-vous m’inviter avec cette adresse Google Play ? Merci !"
  },
  "en": {
    "title": "Snake360 • Android closed beta | iineGames",
    "desc": "Join Snake360 Beta to test the game on Android and send your feedback to iineGames.",
    "back": "Back to site",
    "skip": "Skip to content",
    "language": "Language",
    "label": "Android closed beta",
    "head": "Join the playtest",
    "intro": "Join the group with your Play Store account. Come back here when the test opens to install Snake360.",
    "status": "Your 14 days of testing start when you join the test on Google Play.",
    "shot": "Snake360 in Easy mode on Android",
    "feedback": "Already testing?",
    "send": "Send feedback",
    "faq": "Need help?",
    "q2": "How do I join the test?",
    "a2": "Choose “Join group” in Google Groups. Once the test opens, use the second button with the same account. Join the test on Google Play, then install the game. If access is delayed, try again in a few hours.",
    "q3": "I’m already in the internal test",
    "a3": "Once you have closed test access, leave the internal test before joining the closed test on Google Play. Your 14 days start when you join the closed test.",
    "q4": "The game is already installed",
    "a4": "Choose Update. If you can only uninstall, contact us first to avoid losing your points.",
    "q5": "My data and leaving the test",
    "a5": "The group owner can see your email to manage sign-ups. You can leave the test on Google Play and the group in Google Groups at any time. For questions, email",
    "feedbackBody": "My Snake360 feedback\n\nWhat I tried\n\nWhat worked well or felt confusing\n\nSteps to reproduce any issue",
    "explain": "Play a few times over the 14 days. Do the controls feel natural? Is your high score still there when you reopen the game?",
    "groupLead": "Join the group with your Play Store account. Come back here and opt in on Google Play to install the game.",
    "groupBtn": "1. Join the group",
    "groupPlay": "2. Get it on Google Play",
    "pending": "2. Download coming soon",
    "inviteHelp": "Can’t join the group?",
    "inviteEmail": "Request an invite by email",
    "inviteBody": "Hello, I’d like to test Snake360 on Android. Could you invite this Google Play address? Thank you!"
  },
  "ja": {
    "title": "Snake360 • Android クローズドテスト | iineGames",
    "desc": "Snake360 Beta に参加して Android 版を試し、感想を iineGames にお送りください。",
    "back": "ホームへ",
    "skip": "本文へ移動",
    "language": "言語",
    "label": "Android クローズドテスト",
    "head": "テスター募集中",
    "intro": "Play ストアのアカウントでグループに参加してください。テスト開始後、このページから Snake360 をインストールできます。",
    "status": "Google Play でテストに参加した日から14日間が始まります。",
    "shot": "Android 版 Snake360 のイージーモード（英語画面）",
    "feedback": "参加中の方へ",
    "send": "感想を送る",
    "faq": "ヘルプ",
    "q2": "テストに参加するには？",
    "a2": "Google グループで「グループに参加」を選択します。テスト開始後、同じアカウントで2つ目のボタンから Google Play のテストに参加し、インストールしてください。反映には数時間かかることがあります。",
    "q3": "すでに内部テストに参加しています",
    "a3": "クローズドテストの参加資格を得てから内部テストを退出してください。Google Play でクローズドテストに参加した日から14日間です。",
    "q4": "ゲームはインストール済みです",
    "a4": "「更新」を選びます。削除しかできない場合はポイントを失わないよう、先にご連絡ください。",
    "q5": "個人情報とテストの退出",
    "a5": "グループのオーナーは参加管理のためにメールアドレスを確認できます。Google Play のテスト、Google グループからはいつでも退出できます。お問い合わせ先",
    "feedbackBody": "Snake360 の感想\n\n試したこと\n\n良かった点、迷った点\n\n不具合があれば再現手順",
    "explain": "14日間に何度かプレイしてください。操作はわかりやすいですか？再起動後も記録は残っていますか？",
    "groupLead": "Play ストアのアカウントでグループに参加してください。このページに戻り、Google Play でテストに登録してゲームをインストールします。",
    "groupBtn": "1. グループに参加",
    "groupPlay": "2. Google Play で入手",
    "pending": "2. ダウンロード準備中",
    "inviteHelp": "グループに参加できませんか？",
    "inviteEmail": "メールで招待を依頼",
    "inviteBody": "Android 版 Snake360 のテストへの参加を希望します。この Google Play のアドレスに招待をお願いします。"
  }
};

const available = code => Object.hasOwn(messages, code);
const requested = new URLSearchParams(location.search).get('lang');
let saved;
try {
  if (available(requested)) localStorage.setItem('iinegames-lang', requested);
  saved = localStorage.getItem('iinegames-lang');
} catch { /* The page is usable without storage. */ }
const lang = [requested, saved, navigator.language.split('-')[0], 'en'].find(available);
const copy = messages[lang];
document.documentElement.lang = lang;
document.querySelectorAll('nav [hreflang]').forEach(item => {
  if (item.hreflang === lang) item.setAttribute('aria-current', 'true');
  else item.removeAttribute('aria-current');
  item.addEventListener('click', () => { item.href = '?lang=' + item.hreflang + location.hash; });
});
if (lang !== 'fr') {
  document.querySelectorAll('[data-t]').forEach(node => {
    node.textContent = copy[node.dataset.t];
  });
  document.title = copy.title;
  document.querySelector('meta[name=description]').content = copy.desc;
  document.querySelector('nav').setAttribute('aria-label', copy.language);
  const screen = document.getElementById('screen');
  screen.alt = copy.shot;
  screen.src = 'assets/Snake360/beta/game-en.png';
}

const requestInvite = document.getElementById('request-invite');
requestInvite.href += '&body=' + encodeURIComponent(copy.inviteBody);

const feedback = document.getElementById('feedback');
feedback.href += '&body=' + encodeURIComponent(copy.feedbackBody.replaceAll('\n', '\r\n'));

if (closedTestOpen) {
  const play = document.createElement('a');
  play.href = enrollmentUrl;
  play.id = 'play-access';
  play.className = 'button secondary';
  play.textContent = copy.groupPlay;
  document.getElementById('play-access').replaceWith(play);
  document.querySelector('.lead').textContent = copy.groupLead;
}
