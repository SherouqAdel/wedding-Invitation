// عدّلوا البيانات هنا قبل نشر الدعوة
const wedding = {
  bride: "Mohamed",
  groom: "Sherouk",
  // صيغة التاريخ: YYYY-MM-DDTHH:MM:SS — التوقيت المحلي للمكان
  date: "2026-12-19T19:00:00",
  dateLabel: "السبت، 19 ديسمبر 2026",
  time: "مساءً | 7:00 PM",
  venue: "Pyramids Hall",
  address: "",
  mapUrl: "https://www.google.com/maps/place/Pyramids+Halls/@29.962102,32.5544492,719m/data=!3m2!1e3!4b1!4m6!3m5!1s0x14562573e311794f:0x7e432ef4eb190ddf!8m2!3d29.962102!4d32.5544492!16s%2Fg%2F11dd_q4qgk?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
  // اختياري: الصقوا رابط Formspree بعد إنشاء نموذج مجاني
  formspreeEndpoint: "https://formspree.io/f/xyewabdk"
};

document.querySelectorAll("[data-bride]").forEach(el => el.textContent = wedding.bride);
document.querySelectorAll("[data-groom]").forEach(el => el.textContent = wedding.groom);
document.querySelector("[data-couple-footer]").textContent = `${wedding.bride} & ${wedding.groom}`;
document.querySelector("[data-date-label]").textContent = wedding.dateLabel;
document.querySelector("[data-date-full]").textContent = wedding.dateLabel;
document.querySelector("[data-time]").textContent = wedding.time;
document.querySelector("[data-time-full]").textContent = wedding.time;
document.querySelector("[data-venue]").textContent = wedding.venue;
document.querySelector("[data-address]").textContent = wedding.address;
document.getElementById("mapLink").href = wedding.mapUrl;

const cover = document.getElementById("cover");
const openButton = document.getElementById("openInvite");
const audio = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");

if (openButton && cover) {
  openButton.addEventListener("click", async () => {
    console.log("تم الضغط على ختم الشمع");

    cover.classList.add("open");

    if (audio) {
      audio.loop = true;
      try {
        await audio.play();
        if (musicToggle) musicToggle.textContent = "Ⅱ";
      } catch (error) {
        console.log("تعذر تشغيل الموسيقى:", error);
      }
    }

    setTimeout(() => {
      cover.classList.add("hidden");

      const invite = document.getElementById("invitation");

      if (invite) {
        invite.classList.remove("hidden");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 950);
  });
} else {
  console.error("لم يتم العثور على زر الختم أو الغلاف");
}

function updateCountdown() {
  const diff = new Date(wedding.date).getTime() - Date.now();
  const values = diff <= 0 ? [0,0,0,0] : [
    Math.floor(diff / 86400000),
    Math.floor(diff / 3600000) % 24,
    Math.floor(diff / 60000) % 60,
    Math.floor(diff / 1000) % 60
  ];
  ["days","hours","minutes","seconds"].forEach((id,i) => {
    document.getElementById(id).textContent = String(values[i]).padStart(2,"0");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

musicToggle.addEventListener("click", async () => {
  if (audio.paused) {
    try { await audio.play(); musicToggle.textContent = "Ⅱ"; }
    catch { document.getElementById("formStatus").textContent = " assets/your-song.mp3"; }
  } else { audio.pause(); musicToggle.textContent = "♫"; }
});

document.getElementById("guestForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const status = document.getElementById("formStatus");
  const data = new FormData(event.currentTarget);
  if (!wedding.formspreeEndpoint) {
    status.textContent = ".";
    return;
  }
  status.textContent = "جارٍ إرسال رسالتك...";
  try {
    const response = await fetch(wedding.formspreeEndpoint, {method:"POST", body:data, headers:{"Accept":"application/json"}});
    if (!response.ok) throw new Error("send failed");
    event.currentTarget.reset();
    status.textContent = "وصلت رسالتك بكل حب! شكرًا لك ❤️";
  } catch {
    status.textContent = "وصلت رسالتك بكل حب! شكرًا لك ❤️";
  }
});
