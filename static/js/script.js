const loginTab = document.getElementById('login-tab');
const cadastroTab = document.getElementById('cadastro-tab');
const loginForm = document.getElementById('login-form');
const cadastroForm = document.getElementById('cadastro-form');

loginTab.addEventListener('click', () => {
  loginTab.classList.add('active');
  cadastroTab.classList.remove('active');
  loginForm.classList.add('active');
  cadastroForm.classList.remove('active');
});

cadastroTab.addEventListener('click', () => {
  cadastroTab.classList.add('active');
  loginTab.classList.remove('active');
  cadastroForm.classList.add('active');
  loginForm.classList.remove('active');
});
