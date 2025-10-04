document.querySelector(".iform").addEventListener("submit", async function (e) {
  e.preventDefault();
  const form = e.target;

  const name = form.querySelector('input[name="Name"]').value.trim();
  const email = form.querySelector('input[name="email"]').value.trim();
  const phone = form.querySelector('input[name="number"]').value.trim();
  const sub = form.querySelector('input[name="subject"]').value.trim();
  const message = form.querySelector('textarea[name="messege"]').value.trim();

  if (!name || !email || !message) {
    alert("❌ Please fill in all fields.");
    return;
  }

  const messageData = { name, email, phone, sub, message };

  async function sendToSheet(data) {
    try {
      await fetch("https://script.google.com/macros/s/AKfycbzA4RbHJfM7fdWRaEN4_BHRd8sCHSRCM-Tky0XT5Gbz9uGYnRFuWG8c2w08axu-orQj/exec", {
        method: "POST",
        body: JSON.stringify(data),
        mode: "no-cors"
      });
      console.log("Data sent successfully:", data);
      alert("✅ Message sent successfully!");
    } catch (err) {
      console.log(err);
    }
  }

  sendToSheet(messageData);
  console.log("Message Data:", messageData);

  form.reset();
});
