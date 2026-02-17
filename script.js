const $ = n => document.querySelector(n);
const ls = (k, v) => v ? localStorage.setItem(k, JSON.stringify(v)) : JSON.parse(localStorage.getItem(k));
let codeCache = '';

window.onload = () => {
  autoLogin();
  const u = ls('user');
  if (!u) return;

  if ($('#avatar')) $('#avatar').src = u.avatar;
  if ($('#username')) $('#username').innerText = u.name;
  if ($('#myAvatar')) $('#myAvatar').src = u.avatar;
  if ($('#myName')) $('#myName').innerText = u.name;
  if ($('#intro')) $('#intro').value = u.intro || '';

  if (location.pathname.includes('main')) render();
};

function autoLogin() {
  const au = ls('auto');
  if (au) {
    ls('user', au);
    if (!location.pathname.includes('main')) location.href = 'main.html';
  }
}

function previewAvatar() {
  const f = $('#avatar').files[0];
  if (f) $('#preview').src = URL.createObjectURL(f);
}

function loginVisitor() {
  const name = $('#name').value, pwd = $('#pwd').value;
  if (!name || !pwd) return alert('请填写完整');
  const avatar = $('#avatar').files[0] ? URL.createObjectURL($('#avatar').files[0]) : 'https://picsum.photos/id/64/100/100';
  const user = { role: 'visitor', name, avatar };
  ls('user', user);
  ls('auto', user);
  location.href = 'main.html';
}

function getCode() {
  if (!$('#mail').value) return alert('请输入邮箱');
  codeCache = String(Math.floor(Math.random() * 9000) + 1000);
  alert('验证码：' + codeCache);
}

function loginDev() {
  const name = $('#name').value, pwd = $('#pwd').value, mail = $('#mail').value, code = $('#code').value;
  if (!name || !pwd || !mail || !code) return alert('请填写完整');
  if (code !== codeCache) return alert('验证码错误');
  const avatar = $('#avatar').files[0] ? URL.createObjectURL($('#avatar').files[0]) : 'https://picsum.photos/id/64/100/100';
  const user = { role: 'dev', name, avatar, intro: '' };
  ls('user', user);
  ls('auto', user);
  location.href = 'main.html';
}

function logout() {
  localStorage.clear();
  location.href = 'index.html';
}

function updateAvatar() {
  const f = $('#changeAvatar').files[0];
  if (!f) return;
  const u = ls('user');
  u.avatar = URL.createObjectURL(f);
  ls('user', u);
  ls('auto', u);
  $('#myAvatar').src = u.avatar;
}

function saveIntro() {
  const u = ls('user');
  u.intro = $('#intro').value;
  ls('user', u);
  ls('auto', u);
  alert('保存成功');
}

function goProfile() {
  const u = ls('user');
  if (u.role === 'dev') location.href = 'profile_dev.html';
  else location.href = 'profile_visitor.html';
}

let now = 'mod';
function cat(t) { now = t; render(); }
function search() { render(); }
function render() {
  const list = ls('res') || [];
  const kw = $('#search').value || '';
  const f = list.filter(i => i.type === now && (i.title.includes(kw) || i.intro.includes(kw)));
  $('#list').innerHTML = f.map(i => `
    <div class="item" onclick="open('${i.id}')">
      <img src="${i.imgs[0]}">
      <div class="info"><h3>${i.title}</h3><p>${i.intro.slice(0, 20)}...</p></div>
    </div>
  `).join('');
}
