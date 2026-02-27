function buildQrTargetUrl() {
  const params = new URLSearchParams(window.location.search);
  const paramUrl = params.get("url");
  if (paramUrl) {
    return paramUrl;
  }

  const current = window.location.href;
  if (current.includes("ticket.html")) {
    return current.replace("ticket.html", "index.html");
  }

  return current;
}

function renderQr() {
  const targetUrl = buildQrTargetUrl();
  const qrNode = document.getElementById("qr-code");
  const urlNode = document.getElementById("target-url");

  urlNode.textContent = targetUrl;

  // eslint-disable-next-line no-undef
  new QRCode(qrNode, {
    text: targetUrl,
    width: 236,
    height: 236,
    colorDark: "#2f2a3b",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H,
  });
}

window.addEventListener("DOMContentLoaded", renderQr);
