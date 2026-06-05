let messages = JSON.parse(localStorage.getItem("messages")) || [];
let interval;

// ==================
// تحديث العرض
// ==================
function render() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  messages.forEach((msg, i) => {
    const li = document.createElement("li");
    li.innerHTML = msg + " <button onclick='removeMsg(" + i + ")'>❌</button>";
    list.appendChild(li);
  });

  localStorage.setItem("messages", JSON.stringify(messages));
}

// ==================
// إضافة رسالة
// ==================
function addMessage() {
  const input = document.getElementById("msgInput");
  if (input.value.trim() === "") return;

  messages.push(input.value);
  input.value = "";
  render();
}

// ==================
// حذف رسالة
// ==================
function removeMsg(i) {
  messages.splice(i, 1);
  render();
}

// ==================
// اختيار عشوائي
// ==================
function randomMessage() {
  return messages[Math.floor(Math.random() * messages.length)];
}

// ==================
// إشعار
// ==================
function notify() {
  if (messages.length === 0) return;

  new Notification("تذكير 🔔", {
    body: randomMessage()
  });
}

// ==================
// تشغيل
// ==================
function start() {
  Notification.requestPermission().then(permission => {
    if (permission !== "granted") {
      alert("اسمح بالإشعارات أولاً");
      return;
    }

    let minutes = document.getElementById("timeInput").value;
    let ms = minutes * 60000;

    interval = setInterval(notify, ms);

    alert("تم التشغيل ✔");
  });
}

// ==================
// إيقاف
// ==================
function stop() {
  clearInterval(interval);
  alert("تم الإيقاف ⛔");
}

// أول تحميل
render();