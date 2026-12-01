document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('form').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('ok').hidden = false;
  e.target.reset();
});
