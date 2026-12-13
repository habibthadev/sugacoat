;(function () {
  try {
    var v = localStorage.getItem('sugacoat.theme')
    var dark = window.matchMedia('(prefers-color-scheme: dark)').matches
    if (v === 'dark' || (v !== 'light' && dark)) {
      document.documentElement.dataset.theme = 'dark'
    } else {
      document.documentElement.dataset.theme = 'light'
    }
  } catch {
    document.documentElement.dataset.theme = 'light'
  }
})()
