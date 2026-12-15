window.localStorage.setItem('v4Particles', 'true')

// === ZENTRO OVERRIDE: inject stylesheet ===
;(function(){
  var zcss = document.createElement('link')
  zcss.rel = 'stylesheet'
  zcss.href = '/assets/styles/zentro-override.css?v=4'
  document.head.appendChild(zcss)

  // inter font
  var finter = document.createElement('link')
  finter.rel = 'stylesheet'
  finter.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap'
  document.head.appendChild(finter)
})();

// Nav → sidebar rail with icons only
var nav = document.querySelector('.fixed-nav-bar')

if (nav) {
  var html = `
    <div class="fixed-nav-bar-container">
      <a class="icon" href="/./">z</a>
    </div>
    <div class="fixed-nav-bar-right">
      <a class="navbar-link" href="/./" data-tip="Home" title="Home"><i class="fa-solid fa-house navbar-icon"></i></a>
      <a class="navbar-link" href="/./g" data-tip="Games" title="Games"><i class="fa-solid fa-gamepad navbar-icon"></i></a>
      <a class="navbar-link" href="/./ap" data-tip="Apps" title="Apps"><i class="fa-solid fa-table-cells navbar-icon"></i></a>
      <a class="navbar-link" href="/./t" data-tip="Tabs" title="Tabs"><i class="fa-solid fa-window-restore navbar-icon"></i></a>
      <a class="navbar-link" href="/./emu" data-tip="Emulator" title="Emulator"><i class="fa-solid fa-laptop navbar-icon"></i></a>
      <a class="navbar-link" href="/./s" data-tip="Settings" title="Settings"><i class="fa-solid fa-gear navbar-icon"></i></a>
    </div>`
  nav.innerHTML = html
}

// fix search placeholder (kill broken duck emoji)
document.addEventListener('DOMContentLoaded', function(){
  var is = document.getElementById('is')
  if (is && (is.placeholder.indexOf('ðŸ') > -1 || is.placeholder.indexOf('🦆') > -1)) {
    is.placeholder = 'Search Google or enter URL'
  }
})

// Themes
var themeid = localStorage.getItem('theme')
themeEle = document.createElement('link')
themeEle.rel = 'stylesheet'
if (themeid == 'catppuccinMocha') {
  themeEle.href = '/assets/styles/themes/catppuccin/mocha.css?v=1'
}
if (themeid == 'catppuccinMacchiato') {
  themeEle.href = '/assets/styles/themes/catppuccin/macchiato.css?v=1'
}
if (themeid == 'catppuccinFrappe') {
  themeEle.href = '/assets/styles/themes/catppuccin/frappe.css?v=1'
}
if (themeid == 'catppuccinLatte') {
  themeEle.href = '/assets/styles/themes/catppuccin/latte.css?v=1'
}
document.body.appendChild(themeEle)

// Tab Cloaker
document.addEventListener('DOMContentLoaded', function (event) {
  const icon = document.getElementById('tab-favicon')
  const title = document.getElementById('tab-title')

  function setCloak(nameValue, iconUrl) {
    if (title && nameValue) title.innerHTML = nameValue
    if (icon && iconUrl) icon.href = iconUrl
  }

  const savedName = localStorage.getItem('name')
  const savedIcon = localStorage.getItem('icon')
  if (savedName || savedIcon) setCloak(savedName, savedIcon)
})

// Keyboard shortcut (Ctrl+Shift+X → panic to pLink)
document.addEventListener('DOMContentLoaded', function () {
  document.addEventListener('keydown', function (event) {
    if (event.ctrlKey && event.shiftKey && event.key === 'X') {
      const pLink = localStorage.getItem(encodeURI('pLink')) || 'https://canvas.instructure.com/'
      window.location.replace(pLink)
    }
  })
})

// Lockdown tab unload confirmation toggle
document.addEventListener('DOMContentLoaded', function () {
  const lockdown = localStorage.getItem('lockdown')
  if (lockdown === 'true') {
    window.addEventListener('beforeunload', function (e) {
      e.preventDefault()
      e.returnValue = ''
      return ''
    })
  }
})

// circle animation — kept dead for perf (css hides them)
var circles = []
circles.forEach(function (circle, index) {})
function animateCircles() {
  circles.forEach(function (circle, index) {})
}
