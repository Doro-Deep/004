const formatNumber = n => {
  if (typeof n !== 'number' || isNaN(n)) {
    return '00'
  }
  n = n.toString()
  return n[1] ? n : `0${n}`
}

const formatTime = date => {
  if (!date || !(date instanceof Date)) {
    console.error('formatTime 参数无效:', date)
    return ''
  }

  try {
    const year = date.getFullYear()
    const month = date.getMonth() + 1
    const day = date.getDate()
    const hour = date.getHours()
    const minute = date.getMinutes()

    if (isNaN(year) || isNaN(month) || isNaN(day) || isNaN(hour) || isNaN(minute)) {
      console.error('formatTime 日期解析失败')
      return ''
    }

    return [year, month, day].map(formatNumber).join('-') + ' ' + [hour, minute].map(formatNumber).join(':')
  } catch (e) {
    console.error('formatTime 格式化失败:', e)
    return ''
  }
}

const showToast = (title, icon = 'none') => {
  wx.showToast({
    title,
    icon,
    duration: 2000
  })
}

const showLoading = (title = '加载中...') => {
  wx.showLoading({
    title,
    mask: true
  })
}

const hideLoading = () => {
  wx.hideLoading()
}

const showModal = (content, title = '提示') => {
  return new Promise((resolve, reject) => {
    wx.showModal({
      title,
      content,
      success: res => {
        resolve(res.confirm)
      },
      fail: err => {
        reject(err)
      }
    })
  })
}

const debounce = (fn, delay = 300) => {
  let timer = null
  return function (...args) {
    if (timer) {
      clearTimeout(timer)
    }
    timer = setTimeout(() => {
      fn.apply(this, args)
    }, delay)
  }
}

const throttle = (fn, delay = 300) => {
  let lastTime = 0
  return function (...args) {
    const now = Date.now()
    if (now - lastTime >= delay) {
      lastTime = now
      fn.apply(this, args)
    }
  }
}

module.exports = {
  formatTime,
  formatNumber,
  showToast,
  showLoading,
  hideLoading,
  showModal,
  debounce,
  throttle
}
