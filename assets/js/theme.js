// 配色テーマの切替
// 初期値はOS設定に従い、ユーザーが切り替えた選択は localStorage に保存する。
// ページ読み込み時の適用は、描画前に実行する必要があるため index.html 側にインラインで置いている。
(function () {
  var btn = document.getElementById("theme-toggle");
  if (!btn) return;

  btn.addEventListener("click", function () {
    var root = document.documentElement;
    var current = root.getAttribute("data-theme");

    // 未設定ならOS設定を現在値とみなす
    if (!current) {
      current = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }

    var next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);

    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      // プライベートモード等で保存できない環境でも、切替自体は動作させる
    }
  });
})();
