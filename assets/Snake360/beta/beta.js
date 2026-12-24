// Keep the French content and both registration links usable without scripts.
const messages = {
  "fr": {
    "feedbackBody": "Mon avis sur Snake360\n\nCe que j’ai essayé\n\nCe qui m’a plu ou gêné\n\nEn cas de bug, comment le reproduire",
    "inviteBody": "Bonjour, je souhaite tester Snake360 sur Android. Pouvez-vous m’inviter avec cette adresse Google Play ? Merci !"
  },
  "en": {
    "title": "Snake360 • Android closed beta | iineGames",
    "desc": "Join Snake360 Beta to test the game on Android and send your feedback to iineGames.",
    "back": "Back to site",
    "skip": "Skip to content",
    "head": "Join the Android beta",
    "intro": "Use the same Google account for both steps.",
    "status": "If Google Play says you’re a tester, stay enrolled. Check that the Play Store is using the Google account you used to join the group. In 10 minutes, open this page in Chrome and try step 2 again. If you still need help, email support@iinestudio.com.",
    "shot": "Snake360 on two phones in dark and light themes",
    "feedback": "Already testing?",
    "send": "Send feedback",
    "faq": "Need help?",
    "q2": "How do I join the test?",
    "a2": "Choose “Join group” in Google Groups and confirm. Return here and open Google Play with the same account. Select “Become a tester” and download the game. Your 14 days start when you join on Google Play.",
    "q3": "I’m already in the internal test",
    "a3": "To switch to the closed test, join the group and leave the internal test on Google Play. Then use the second button to join the closed test.",
    "q4": "The game is already installed",
    "a4": "Choose Update. If you can only uninstall, contact us first to avoid losing your points.",
    "q5": "My data and leaving the test",
    "a5": "The group owner can see your email to manage sign-ups. You can leave the test on Google Play and the group in Google Groups at any time. For questions, email",
    "feedbackBody": "My Snake360 feedback\n\nWhat I tried\n\nWhat worked well or felt confusing\n\nSteps to reproduce any issue",
    "explain": "Play a few times over the 14 days. Do the controls feel natural? Is your high score still there when you reopen the game?",
    "testPace": "Join the beta for 14 days (3–5 games a week).",
    "testGoal": "You’ll help me improve the game and release it on Google Play!",
    "groupBtn": "1. Join the group",
    "groupPlay": "2. Open Google Play",
    "inviteHelp": "Can’t join the group?",
    "inviteEmail": "Request an invite by email",
    "inviteBody": "Hello, I’d like to test Snake360 on Android. Could you invite this Google Play address? Thank you!",
    "stepGroup": "Join the Snake360 Beta group, then return here.",
    "stepPlay": "Join the test on Google Play and install the game.",
    "accessQuestion": "Google Play says “Item not found” or “App not available”",
    "installQuestion": "Can’t find the game after joining?",
    "installRetry": "Try step 2 again in 10 minutes with the same Google account."
  },
  "ja": {
    "title": "Snake360 • Android クローズドテスト | iineGames",
    "desc": "Snake360 Beta に参加して Android 版を試し、感想を iineGames にお送りください。",
    "back": "ホームへ",
    "skip": "本文へ移動",
    "head": "Android 版ベータテストに参加",
    "intro": "どちらの手順でも同じ Google アカウントを使用してください。",
    "status": "テスター登録が完了している場合は、退会する必要はありません。グループに参加した Google アカウントを Play ストアでも使っているか確認してください。10分後に Chrome でこのページを開き、手順2をもう一度お試しください。解決しない場合は support@iinestudio.com までご連絡ください。",
    "shot": "2台のスマートフォンに表示された Snake360 のダークテーマとライトテーマ",
    "feedback": "参加中の方へ",
    "send": "感想を送る",
    "faq": "ヘルプ",
    "q2": "テストに参加するには？",
    "a2": "Google グループで「グループに参加」を選んで確定します。このページに戻り、同じアカウントで Google Play を開きます。「テスターになる」を選び、ゲームをダウンロードします。14日間のテスト期間は Google Play での参加登録から始まります。",
    "q3": "すでに内部テストに参加しています",
    "a3": "クローズドテストに移るには、グループに参加してから Google Play で内部テストを退出します。その後、2つ目のボタンからクローズドテストに登録してください。",
    "q4": "ゲームはインストール済みです",
    "a4": "「更新」を選びます。削除しかできない場合はポイントを失わないよう、先にご連絡ください。",
    "q5": "個人情報とテストの退出",
    "a5": "グループのオーナーは参加管理のためにメールアドレスを確認できます。Google Play のテスト、Google グループからはいつでも退出できます。お問い合わせ先",
    "feedbackBody": "Snake360 の感想\n\n試したこと\n\n良かった点、迷った点\n\n不具合があれば再現手順",
    "explain": "14日間に何度かプレイしてください。操作はわかりやすいですか？再起動後も記録は残っていますか？",
    "testPace": "14日間のベータテストに参加しませんか？（週3〜5回が目安です）",
    "testGoal": "ゲームの改善とGoogle Playでのリリースに、ぜひ力を貸してください！",
    "groupBtn": "1. グループに参加",
    "groupPlay": "2. Google Play を開く",
    "inviteHelp": "グループに参加できませんか？",
    "inviteEmail": "メールで招待を依頼",
    "inviteBody": "Android 版 Snake360 のテストへの参加を希望します。この Google Play のアドレスに招待をお願いします。",
    "stepGroup": "Snake360 Beta グループに参加し、このページに戻ります。",
    "stepPlay": "Google Play でテストに登録し、ゲームをインストールします。",
    "accessQuestion": "Google Play でゲームが見つからない、または利用できない場合",
    "installQuestion": "参加後にゲームが見つかりませんか？",
    "installRetry": "10分後に同じ Google アカウントで手順2をもう一度お試しください。"
  }
};

const strings = [...document.querySelectorAll('[data-t]')];
const description = document.querySelector('meta[name="description"]');
const phones = document.getElementById('screen');
const invite = document.getElementById('request-invite');
const feedback = document.getElementById('feedback');
const inviteUrl = invite.href;
const feedbackUrl = feedback.href;

Object.assign(messages.fr, {
  title: document.title,
  desc: description.content,
  shot: phones.alt,
  ...Object.fromEntries(strings.map(node => [node.dataset.t, node.textContent]))
});

function renderLanguage() {
  const copy = messages[document.documentElement.lang] || messages.fr;
  strings.forEach(node => { node.textContent = copy[node.dataset.t]; });
  document.title = copy.title;
  description.content = copy.desc;
  phones.alt = copy.shot;
  invite.href = inviteUrl + '&body=' + encodeURIComponent(copy.inviteBody);
  feedback.href = feedbackUrl + '&body=' + encodeURIComponent(copy.feedbackBody.replaceAll('\n', '\r\n'));
}

// Remember the language of a direct invitation when returning to the homepage.
const requested = new URLSearchParams(location.search).get('lang');
if (Object.hasOwn(messages, requested)) {
  try { localStorage.setItem('iinegames-lang', requested); } catch { /* Storage is optional. */ }
}
document.addEventListener('languageChanged', renderLanguage);
renderLanguage();
