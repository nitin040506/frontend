/* Demo only: no real login or payment happens. Connect these forms to your backend. */
const $ = (s) => document.querySelector(s);
const cart = JSON.parse(localStorage.getItem("cart") || "[]");

function fail(form, errors) {
  form.querySelectorAll(".err").forEach((p) => {
    const msg = errors[p.dataset.for] || "";
    p.textContent = msg;
    form.querySelector("#" + p.dataset.for).setAttribute("aria-invalid", !!msg);
  });
  return Object.keys(errors).length === 0;
}
const emailOk = (v) => /^\S+@\S+\.\S+$/.test(v);

document.querySelectorAll(".add").forEach((b) =>
  b.addEventListener("click", () => {
    cart.push({ name: b.dataset.name, price: +b.dataset.price });
    localStorage.setItem("cart", JSON.stringify(cart));
    b.textContent = "Added (" + cart.length + " in cart)";
  })
);

const login = $("#login");
if (login) login.addEventListener("submit", (e) => {
  e.preventDefault();
  const err = {};
  if (!emailOk($("#email").value)) err.email = "Enter an email like name@example.com.";
  if (!$("#pw").value) err.pw = "Enter your password.";
  if (fail(login, err)) location.href = "index.html";
});

const signup = $("#signup");
if (signup) signup.addEventListener("submit", (e) => {
  e.preventDefault();
  const err = {};
  if (!$("#name").value.trim()) err.name = "Tell us what to call you.";
  if (!emailOk($("#email").value)) err.email = "Enter an email like name@example.com.";
  if ($("#pw").value.length < 8) err.pw = "Use at least 8 characters.";
  if (fail(signup, err)) location.href = "index.html";
});

const pay = $("#pay");
if (pay) {
  const items = cart.length ? cart : [{ name: "Trailing pothos", price: 449 }];
  $("#items").innerHTML = items.map((i) => `<li><span>${i.name}</span><span>₹${i.price}</span></li>`).join("");
  $("#total").textContent = "₹" + items.reduce((s, i) => s + i.price, 0);
  $("#card").addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  });
  $("#exp").addEventListener("input", (e) => {
    const d = e.target.value.replace(/\D/g, "").slice(0, 4);
    e.target.value = d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d;
  });
  pay.addEventListener("submit", (e) => {
    e.preventDefault();
    const err = {};
    if (!$("#cname").value.trim()) err.cname = "Enter the name printed on your card.";
    if ($("#card").value.replace(/\s/g, "").length !== 16) err.card = "Card numbers have 16 digits.";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test($("#exp").value)) err.exp = "Use MM/YY, like 08/28.";
    if (!/^\d{3,4}$/.test($("#cvv").value)) err.cvv = "Enter the 3 or 4 digit code.";
    if (fail(pay, err)) {
      localStorage.removeItem("cart");
      $("#checkout").classList.add("hidden");
      $("#done").classList.remove("hidden");
    }
  });
}
