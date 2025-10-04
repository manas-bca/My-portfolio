let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
  menuIcon.classList.toggle('fa-xmark');
  menuIcon.classList.toggle('fa-bars');
  navbar.classList.toggle('active');
};



let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

navLinks.forEach(link => {

  link.addEventListener('click', () => {
    menuIcon.classList.toggle('fa-xmark');
    menuIcon.classList.toggle('fa-bars');
    navbar.classList.remove('active');

  });
});

// window.onscroll = () => {
//     sections.forEach(sec => {
//         let top = window.scrollY;
//         let offseat = sec.offsetTop - 150;
//         let height = sec.offsetHeight;
//         let id = sec.getAttribute('id');

//         if (top >= offseat && top < offseat + height) {
//             navLinks.forEach(links => {
//                 links.classList.remove('active');
//                 let targetlink = document.querySelector('headernav.a[href*="${id}"]');
//                 if (targetlink)targetlink.classList.add('active');
//             });
//         };
//     });

//      let header = document.querySelector('header');

//      header.classList.toggle('sticky', window.scrollY > 100);

//     document.querySelector(".iform").addEventListener("submit", async function (e) {
//     e.preventDefault();
//     const form = e.target;

//     const name = form.querySelector('input[name="name"]').value.trim();
//     const email = form.querySelector('input[name="email"]').value.trim();
//     const phone = form.querySelector('input[name="number"]').value.trim();
//     const sub = form.querySelector('input[name="subject"]').value.trim();
//     const message = form.querySelector('textarea[name="message"]').value.trim();

//     if (!name || !email || !message) {
//       alert("❌ Please fill in all fields.");
//       return;
//     }

//     const messageData = { name, email,phone,sub, message };

//       async function sendToSheet(data) {
//     try {
//       await fetch("https://script.google.com/macros/s/AKfycbwlCzzmYN86z-QHXj9P0i1hzeTD4Z7Fwcr-8NFdVvVrM0FCQbJGMTfB0qtLMGTqcKiCEA/exec", {
//         method: "POST",
//         body: JSON.stringify(data),
//         mode: "no-cors"
//       });
//       console.log("Data sent successfully:", data);
//       alert("✅ Message sent successfully!");
//     } catch (err) {
//       console.log(err);
//     }
//   }

//     sendToSheet(messageData);
//     console.log("Message Data:", messageData);

//     form.reset();
// });

window.onscroll = () => {
  sections.forEach(sec => {
    let top = window.scrollY;
    let offseat = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute('id');

    if (top >= offseat && top < offseat + height) {
      navLinks.forEach(links => {
        links.classList.remove('active');
        let targetlink = document.querySelector('headernav.a[href*="${id}"]');
        if (targetlink) targetlink.classList.add('active');
      });
    };
  });

  let header = document.querySelector('header');

  header.classList.toggle('sticky', window.scrollY > 100);
};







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


ScrollReveal({
  // reset: true,
  distance: '80px',
  duration: 2000,
  delay: 200
});


ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.home-img, .portfolio-box, .contact form', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' });



const typed = new Typed('.multiple-text', {
  strings: ['Developer', 'Web Developer', 'Coder'],
  typeSpeed: 100,
  backSpeed: 100,
  backDelay: 1000,
  loop: true
});