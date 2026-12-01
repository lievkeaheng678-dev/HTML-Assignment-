/* ===== Data ===== */
// Replace the "img" value with a real photo path later, e.g. "images/angkor-wat.jpg"
const destinations = [
  { id: 1, name: "Angkor Wat Sunrise", type: "Temples", price: 25, icon: "🌅", img: "https://imgs.search.brave.com/FQrwulzOJN1hW27gcUl59MQxdbjOVQJUhQELa1CRB8k/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9hbmdr/b3Itd2F0LXNpZW0t/cmVhcC1jYW1ib2Rp/YS0xNzY5ODQ0Ny5q/cGc", colors: ["#F2A93B", "#C8366B"],
    desc: "Watch the sun rise behind the world's largest religious monument. Pick-up at 4:45 AM." },
  { id: 2, name: "Bayon Temple", type: "Temples", price: 20, icon: "🗿", img: "https://imgs.search.brave.com/MVSGkEnMEqvsOnPMDiagKbyFljYQ0obtFqnhyMARPZs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzAxLzMyLzg1LzU2/LzM2MF9GXzEzMjg1/NTYxNV9lV2drbkRy/UklGWHZNTmZqWkJh/MmUzOXhrZXdKVW12/ei5qcGc", colors: ["#1B5E4E", "#5C8F7B"],
    desc: "Walk among 216 giant smiling stone faces inside Angkor Thom." },
  { id: 3, name: "Ta Prohm (Tomb Raider)", type: "Temples", price: 20, icon: "🌳", img: "https://imgs.search.brave.com/aPDHh-uUKiUNvY375cqZuNCSAWFsPRN4tGAF3uocSQ4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE0/MDc2MTc2Ni9mci9w/aG90by9jYW1ib2Rp/YS10YS1wcm9obS10/ZW1wbGUuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPUVwZ0dP/bDRoRGhBTWJpM0tD/b0pqaHJLN1NGWWxa/SGotLTlobF8zekd1/NW89", colors: ["#2E5B3A", "#8AA35B"],
    desc: "Giant tree roots grow over ruined stone walls. Best in the morning light." },
  { id: 4, name: "Banteay Srei", type: "Temples", price: 30, icon: "🌸", img: "https://imgs.search.brave.com/mihPVVVqhuXAfkuAfX5WPH2eTDbEKKKCpDu8xV6TVCI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/dGhlYW5na29yZ3Vp/ZGUubmV0L3VzZXJm/aWxlcy9iYW50ZWF5/LXNyZWktdGVtcGxl/LmpwZw", colors: ["#C8366B", "#E88AA9"],
    desc: "A small pink sandstone temple with very detailed carvings, 25 km from town." },
  { id: 5, name: "Tonle Sap Floating Village", type: "Nature", price: 28, icon: "🛶", img: "https://imgs.search.brave.com/e2F42TRqkjT8a1H5Aof4_zFmiBwHE4bCJeOKdUov1fw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLmhh/cHB5dG92aXNpdC5j/b20vdG91ci90b25s/ZS1zYXAta29tcG9u/Zy1waGx1ay1mbG9h/dGluZy12aWxsYWdl/LXQ1NzEzMDItMS5q/cGc", colors: ["#2A7F9E", "#6FC1D6"],
    desc: "Take a boat through homes and schools built on stilts over the lake." },
  { id: 6, name: "Kulen Mountain & Waterfall", type: "Nature", price: 35, icon: "💦", img: "https://imgs.search.brave.com/6SeafV4PfAhO5Lsr0_008c_KF2GRMZ5d2zKu_6w8gpk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Z29jYW1ib2RpYS50/b3Vycy93cC1jb250/ZW50L3VwbG9hZHMv/MjAxOC8wOS9XYXRl/cmZhbGwtaW4tS3Vs/ZW4tTW91bnRhaW4u/anBn", colors: ["#2E7C67", "#9BD3A8"],
    desc: "Swim at the waterfall and visit the 1,000 Lingas river carvings." },
  { id: 7, name: "Pub Street Night Tuk-Tuk", type: "City", price: 12, icon: "🍹", img: "https://imgs.search.brave.com/-0Y2-lfFXG4r29ys1bcp5jiv9fv6TmMvvNt4FUwA_iA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9kMTIy/YXhweG0zOXdvaS5j/bG91ZGZyb250Lm5l/dC9pbWFnZXMvZGVz/dGluYXRpb25zL29y/aWdpbi81ZmEyNWJm/NjZlZWQ5LmpwZw", colors: ["#5B2A86", "#C8366B"],
    desc: "Evening ride through the Night Market, Pub Street and street-food stalls." },
  { id: 8, name: "Phare Cambodian Circus", type: "City", price: 18, icon: "🎪", img: "https://imgs.search.brave.com/kzx3SBBpmvK6nEHOyY6nhFUF9tr2pkKPU3J_02TwQq8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudHJhdmVsYW5k/bGVpc3VyZWFzaWEu/Y29tL3dwLWNvbnRl/bnQvdXBsb2Fkcy9z/aXRlcy8yLzIwMjQv/MDcvMTYxMTQzMzYv/RmVhdHVyZWQtSW5z/aWRlLTEtMTEuanBn", colors: ["#B3261E", "#F2A93B"],
    desc: "A live show of acrobatics and music. Includes return tuk-tuk from your hotel." }
];

/* ===== Helpers ===== */
const $ = (s) => document.querySelector(s);
const load = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

let users = load("sr_users", []);
let session = load("sr_session", null);   // email of the logged-in user
let favs = load("sr_favs", []);
let bookings = load("sr_bookings", []);   // { id, email, destId, date, guests, total, sunrise }
let activeType = "All", pendingDest = null, authMode = "login", afterLogin = null;

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), 2600);
}
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const currentUser = () => users.find((u) => u.email === session);
const myBookings = () => bookings.filter((b) => b.email === session);

/* ===== Navbar ===== */
$("#menuBtn").addEventListener("click", () => {
  const open = $("#navLinks").classList.toggle("open");
  $("#menuBtn").setAttribute("aria-expanded", open);
});
document.querySelectorAll(".nav-links a").forEach((a) => a.addEventListener("click", () => $("#navLinks").classList.remove("open")));

function renderAuthArea() {
  const u = currentUser();
  $("#authArea").innerHTML = u
    ? `<span class="user-chip">Hi, ${esc(u.name.split(" ")[0])}${u.type ? " (" + esc(u.type) + ")" : ""} <button class="btn btn-small" id="logoutBtn">Log out</button></span>`
    : `<button class="btn btn-small" id="loginBtn">Log in / Sign up</button>`;
  $("#heroJoin").hidden = !!u;
  $("#bookingCount").textContent = myBookings().length;
  const l = $("#logoutBtn"), i = $("#loginBtn");
  if (l) l.onclick = logout;
  if (i) i.onclick = () => openAuth("login");
}

/* ===== Modal helpers ===== */
function openModal(el) { el.hidden = false; const f = el.querySelector("input"); if (f) setTimeout(() => f.focus(), 50); }
function closeAll() { document.querySelectorAll(".overlay, .drawer").forEach((m) => (m.hidden = true)); }
document.addEventListener("click", (e) => {
  if (e.target.matches("[data-close]") || e.target.classList.contains("overlay")) closeAll();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });

/* ===== Auth ===== */
function setAuthMode(mode) {
  authMode = mode;
  const signup = mode === "signup";
  document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === mode));
  $("#nameRow").hidden = !signup;
  $("#authTitle").textContent = signup ? "Create your account" : "Welcome back";
  $("#authSubmit").textContent = signup ? "Sign up" : "Log in";
  $("#password").autocomplete = signup ? "new-password" : "current-password";
  $("#authError").textContent = "";
}
function openAuth(mode, then) { afterLogin = then || null; setAuthMode(mode); openModal($("#authModal")); }
document.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => setAuthMode(t.dataset.tab)));
$("#heroJoin").addEventListener("click", () => openAuth("signup"));

$("#authForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#name").value.trim();
  const email = $("#email").value.trim().toLowerCase();
  const pass = $("#password").value;
  const err = (m) => ($("#authError").textContent = m);

  if (!/^\S+@\S+\.\S+$/.test(email)) return err("Enter a valid email like name@example.com.");
  if (pass.length < 6) return err("Password needs at least 6 characters.");
  const type = $("#userType").value;
  if (!type) return err("Select a type: Admin, User or Moderator.");

  if (authMode === "signup") {
    if (name.length < 2) return err("Enter your full name.");
    if (users.some((u) => u.email === email)) return err("This email already has an account. Try logging in.");
    users.push({ name, email, pass, type }); // demo only: real sites never store plain passwords
    save("sr_users", users);
    toast("Account created. Welcome, " + name.split(" ")[0] + "!");
  } else {
    const u = users.find((x) => x.email === email && x.pass === pass);
    if (!u) return err("Email or password is wrong. Check both and try again.");
    if (u.type !== type) return err("This account is not a " + type + ". Select the type you signed up with.");
    toast("Logged in. Welcome back, " + u.name.split(" ")[0] + "!");
  }
  session = email; save("sr_session", session);
  $("#authForm").reset(); closeAll(); renderAuthArea();
  if (afterLogin) { const fn = afterLogin; afterLogin = null; fn(); }
});

function logout() {
  session = null; save("sr_session", null);
  renderAuthArea(); closeAll(); toast("You are logged out.");
}

/* ===== Destinations ===== */
function renderChips() {
  const types = ["All", ...new Set(destinations.map((d) => d.type))];
  $("#chips").innerHTML = types.map((t) => `<button class="chip ${t === activeType ? "active" : ""}" data-type="${t}">${t}</button>`).join("");
}
$("#chips").addEventListener("click", (e) => {
  if (!e.target.dataset.type) return;
  activeType = e.target.dataset.type; renderChips(); renderCards();
});
$("#search").addEventListener("input", renderCards);
$("#sort").addEventListener("change", renderCards);

function renderCards() {
  const q = $("#search").value.trim().toLowerCase();
  const sort = $("#sort").value;
  let list = destinations.filter((d) =>
    (activeType === "All" || d.type === activeType) &&
    (d.name + d.desc).toLowerCase().includes(q));
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);

  $("#empty").hidden = list.length > 0;
  $("#grid").innerHTML = list.map((d) => {
    const bg = d.img ? `url(${d.img}) center/cover` : `linear-gradient(135deg, ${d.colors[0]}, ${d.colors[1]})`;
    const on = favs.includes(d.id);
    return `<article class="card">
      <div class="thumb" style="background:${bg}">
        ${d.img ? "" : `<span aria-hidden="true">${d.icon}</span><small>Image placeholder</small>`}
        <button class="fav ${on ? "on" : ""}" data-fav="${d.id}" aria-pressed="${on}" aria-label="Save ${esc(d.name)}">${on ? "♥" : "♡"}</button>
      </div>
      <div class="card-body">
        <h3>${esc(d.name)}</h3>
        <p>${esc(d.desc)}</p>
        <div class="card-foot">
          <div class="price">$${d.price} <span>per tour</span></div>
          <button class="btn btn-small" data-book="${d.id}">Book now</button>
        </div>
      </div>
    </article>`;
  }).join("");
}

$("#grid").addEventListener("click", (e) => {
  const fav = e.target.closest("[data-fav]");
  const book = e.target.closest("[data-book]");
  if (fav) {
    const id = +fav.dataset.fav;
    favs = favs.includes(id) ? favs.filter((x) => x !== id) : [...favs, id];
    save("sr_favs", favs); renderCards();
  }
  if (book) startBooking(+book.dataset.book);
});

/* ===== Booking ===== */
function startBooking(id) {
  if (!session) {
    toast("Please log in to book.");
    return openAuth("login", () => startBooking(id));
  }
  pendingDest = destinations.find((d) => d.id === id);
  $("#bookTitle").textContent = "Book: " + pendingDest.name;
  const today = new Date().toISOString().split("T")[0];
  $("#bookDate").min = today; $("#bookDate").value = "";
  $("#bookGuests").value = 2; $("#bookSunrise").checked = false;
  $("#bookError").textContent = "";
  updateTotal(); openModal($("#bookModal"));
}
function calcTotal() {
  const g = Math.min(6, Math.max(1, parseInt($("#bookGuests").value) || 1));
  const perTour = pendingDest.price + ($("#bookSunrise").checked ? 5 : 0);
  return { guests: g, total: perTour * g };
}
function updateTotal() { $("#bookTotal").textContent = "$" + calcTotal().total; }
["bookGuests", "bookSunrise"].forEach((id) => $("#" + id).addEventListener("input", updateTotal));

$("#bookForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const date = $("#bookDate").value;
  if (!date) return ($("#bookError").textContent = "Choose a date for your tour.");
  if (date < $("#bookDate").min) return ($("#bookError").textContent = "That date has passed. Choose today or later.");
  const { guests, total } = calcTotal();
  bookings.push({ id: Date.now(), email: session, destId: pendingDest.id, date, guests, total, sunrise: $("#bookSunrise").checked });
  save("sr_bookings", bookings);
  closeAll(); renderAuthArea();
  toast("Booked " + pendingDest.name + " for " + date + ".");
});

/* ===== My bookings drawer ===== */
function renderBookings() {
  const list = myBookings();
  $("#bookingList").innerHTML = list.length
    ? list.map((b) => {
        const d = destinations.find((x) => x.id === b.destId);
        return `<li><div><b>${esc(d.name)}</b><small>${b.date} · ${b.guests} guest${b.guests > 1 ? "s" : ""}${b.sunrise ? " · sunrise" : ""}</small><small>Total $${b.total}</small></div>
        <button data-cancel="${b.id}">Cancel</button></li>`;
      }).join("")
    : "<p>No bookings yet. Pick a destination and press “Book now”.</p>";
}
$("#myBookingsBtn").addEventListener("click", () => {
  $("#navLinks").classList.remove("open");
  if (!session) { toast("Log in to see your bookings."); return openAuth("login", () => $("#myBookingsBtn").click()); }
  renderBookings(); $("#drawer").hidden = false;
});
$("#bookingList").addEventListener("click", (e) => {
  const id = e.target.dataset.cancel;
  if (!id) return;
  bookings = bookings.filter((b) => b.id !== +id);
  save("sr_bookings", bookings); renderBookings(); renderAuthArea(); toast("Booking cancelled.");
});

/* ===== Start ===== */
renderAuthArea(); renderChips(); renderCards();