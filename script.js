(function () {
  const card = document.getElementById("card");
  const copyBtn = document.getElementById("copyBtn");
  const toast = document.getElementById("toast");
  const email = "hyoonlee@gmail.com";

  let toastTimer;

  function showToast() {
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 2000);
  }

  copyBtn.addEventListener("click", async function () {
    try {
      await navigator.clipboard.writeText(email);
      toast.textContent = "복사했어요!";
      showToast();
    } catch {
      toast.textContent = "브라우저에서 복사를 지원하지 않아요.";
      showToast();
    }
  });

  const prefersReduced =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 카드에 살짝 기울기 (마우스/터치, 모션 줄이기 설정이면 생략)
  const maxTilt = 8;

  function setTilt(rx, ry) {
    card.style.transform = "perspective(900px) rotateX(" + rx + "deg) rotateY(" + ry + "deg)";
  }

  function resetTilt() {
    card.style.transform = "";
  }

  if (prefersReduced) {
    return;
  }

  card.addEventListener("mousemove", function (e) {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt(-y * maxTilt * 2, x * maxTilt * 2);
  });

  card.addEventListener("mouseleave", resetTilt);

  card.addEventListener(
    "touchmove",
    function (e) {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      const rect = card.getBoundingClientRect();
      const x = (t.clientX - rect.left) / rect.width - 0.5;
      const y = (t.clientY - rect.top) / rect.height - 0.5;
      setTilt(-y * maxTilt * 2, x * maxTilt * 2);
    },
    { passive: true }
  );

  card.addEventListener("touchend", resetTilt);
  card.addEventListener("touchcancel", resetTilt);
})();
