<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>專屬蝦皮分潤轉連結器</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #f5f5f5; display: flex; justify-content: center; padding: 32px 16px; }
    .card { background: #fff; max-width: 460px; width: 100%; padding: 24px; border-radius: 16px; box-shadow: 0 4px 16px rgba(0,0,0,0.08); }
    h2 { margin-top: 0; color: #ee4d2d; font-size: 20px; }
    p { color: #555; font-size: 14px; line-height: 1.5; }
    textarea, input { width: 100%; box-sizing: border-box; padding: 12px; border: 1px solid #ddd; border-radius: 10px; font-size: 14px; margin-bottom: 12px; }
    button { width: 100%; padding: 14px; border: none; border-radius: 10px; background: #ee4d2d; color: #fff; font-size: 16px; font-weight: bold; cursor: pointer; }
    button:disabled { background: #ffa39e; cursor: not-allowed; }
    .result-box { display: none; margin-top: 16px; padding-top: 16px; border-top: 1px dashed #eee; }
    .go-btn { background: #26aa99; margin-bottom: 8px; }
    .copy-btn { background: #666; font-size: 14px; padding: 10px; }
  </style>
</head>
<body>
  <div class="card">
    <h2>🧡 蝦皮專屬購物連結轉換器</h2>
    <p>直接貼上從蝦皮 App 複製的<strong>整段分享文字</strong>或短網址即可：</p>
    <textarea id="rawInput" rows="4" placeholder="請貼上蝦皮分享文字或 https://shopee.tw..."></textarea>
    <button id="convertBtn" onclick="convertLink()">產生我的專屬連結</button>

    <div class="result-box" id="resultBox">
      <input type="text" id="outputUrl" readonly />
      <button class="go-btn" onclick="openAffiliateLink()">直接前往蝦皮購買 ➔</button>
      <button class="copy-btn" onclick="copyOnly()">僅複製連結</button>
    </div>
  </div>

  <script>
    async function convertLink() {
      const text = document.getElementById("rawInput").value.trim();
      if (!text) {
        alert("請先貼上蝦皮分享文字或網址喔！");
        return;
      }

      const btn = document.getElementById("convertBtn");
      btn.disabled = true;
      btn.innerText = "正在解析網址中...";

      try {
        const res = await fetch("/api/convert", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ rawText: text })
        });
        const data = await res.json();

        if (!res.ok) {
          alert(data.error || "轉換失敗，請確認網址是否正確");
          return;
        }

        document.getElementById("outputUrl").value = data.affiliateUrl;
        document.getElementById("resultBox").style.display = "block";
      } catch (e) {
        alert("連線發生錯誤，請稍後再試！");
      } finally {
        btn.disabled = false;
        btn.innerText = "產生我的專屬連結";
      }
    }

    function openAffiliateLink() {
      const url = document.getElementById("outputUrl").value;
      window.location.href = url;
    }

    function copyOnly() {
      const output = document.getElementById("outputUrl");
      output.select();
      navigator.clipboard.writeText(output.value);
      alert("已複製專屬分潤連結！");
    }
  </script>
</body>
</html>
