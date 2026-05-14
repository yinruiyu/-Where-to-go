Component({
  properties: {
    items: {
      type: Array,
      value: []
    },
    colors: {
      type: Array,
      value: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4']
    }
  },

  data: {
    isSpinning: false
  },

  ready: function () {
    this.drawWheel()
  },

  observers: {
    'items': function () {
      this.drawWheel()
    }
  },

  methods: {
    drawWheel: function () {
      const items = this.properties.items
      if (!items || items.length === 0) return

      const ctx = wx.createCanvasContext('myWheel', this)
      const size = 280
      const center = size / 2
      const radius = center - 10

      ctx.clearRect(0, 0, size, size)

      const count = items.length
      const anglePerItem = (2 * Math.PI) / count

      const fontSize = Math.max(7, Math.min(14, 100 / count))

      for (let i = 0; i < count; i++) {
        const startAngle = i * anglePerItem - Math.PI / 2
        const endAngle = startAngle + anglePerItem

        ctx.beginPath()
        ctx.moveTo(center, center)
        ctx.arc(center, center, radius, startAngle, endAngle)
        ctx.closePath()
        ctx.setFillStyle(this.properties.colors[i % this.properties.colors.length])
        ctx.fill()
        ctx.setStrokeStyle('#fff')
        ctx.setLineWidth(0.5)
        ctx.stroke()

        ctx.save()
        ctx.translate(center, center)
        ctx.rotate(startAngle + anglePerItem / 2 + Math.PI / 2)
        
        ctx.setFontSize(fontSize)
        ctx.setFillStyle('#fff')
        ctx.setTextAlign('center')
        ctx.setTextBaseline('middle')

        const text = items[i].name || items[i]
        
        const maxCharsPerLine = Math.max(4, Math.min(8, Math.floor(80 / count)))
        const chars = []
        for (let k = 0; k < text.length; k++) {
          chars.push(text[k])
        }

        const lines = []
        let line = ''
        for (let k = 0; k < chars.length; k++) {
          line += chars[k]
          if (line.length >= maxCharsPerLine && k < chars.length - 1) {
            lines.push(line)
            line = ''
          }
        }
        if (line) lines.push(line)

        const lineHeight = fontSize + 2
        const totalHeight = lines.length * lineHeight
        const startY = -(totalHeight / 2) + lineHeight / 2

        lines.forEach((l, lineIndex) => {
          ctx.fillText(l, radius * 0.55, startY + lineIndex * lineHeight)
        })
        
        ctx.restore()
      }

      ctx.beginPath()
      ctx.arc(center, center, 10, 0, 2 * Math.PI)
      ctx.setFillStyle('#fff')
      ctx.fill()

      ctx.draw()
    },

    spin: function () {
      const items = this.properties.items
      if (this.data.isSpinning || !items || items.length === 0) return

      this.setData({ isSpinning: true })

      const count = items.length
      const randomIndex = Math.floor(Math.random() * count)
      const targetAngle = 360 * 5 + randomIndex * (360 / count)

      const ctx = wx.createCanvasContext('myWheel', this)
      const size = 280
      const center = size / 2
      const radius = center - 10

      const fontSize = Math.max(7, Math.min(14, 100 / count))

      let currentDeg = 0
      const duration = 4000
      const startTime = Date.now()

      const animate = () => {
        const elapsed = Date.now() - startTime
        const progress = Math.min(elapsed / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        currentDeg = targetAngle * eased

        ctx.clearRect(0, 0, size, size)

        const anglePerItem = (2 * Math.PI) / count
        const rotateRad = (currentDeg * Math.PI) / 180

        ctx.save()
        ctx.translate(center, center)
        ctx.rotate(rotateRad)

        for (let i = 0; i < count; i++) {
          const startAngle = i * anglePerItem - Math.PI / 2
          const endAngle = startAngle + anglePerItem

          ctx.beginPath()
          ctx.moveTo(0, 0)
          ctx.arc(0, 0, radius, startAngle, endAngle)
          ctx.closePath()
          ctx.setFillStyle(this.properties.colors[i % this.properties.colors.length])
          ctx.fill()
          ctx.setStrokeStyle('#fff')
          ctx.setLineWidth(0.5)
          ctx.stroke()

          ctx.save()
          ctx.rotate(startAngle + anglePerItem / 2 + Math.PI / 2)
          
          ctx.setFontSize(fontSize)
          ctx.setFillStyle('#fff')
          ctx.setTextAlign('center')
          ctx.setTextBaseline('middle')

          const text = items[i].name || items[i]
          
          const maxCharsPerLine = Math.max(4, Math.min(8, Math.floor(80 / count)))
          const chars = []
          for (let k = 0; k < text.length; k++) {
            chars.push(text[k])
          }

          const lines = []
          let line = ''
          for (let k = 0; k < chars.length; k++) {
            line += chars[k]
            if (line.length >= maxCharsPerLine && k < chars.length - 1) {
              lines.push(line)
              line = ''
            }
          }
          if (line) lines.push(line)

          const lineHeight = fontSize + 2
          const totalHeight = lines.length * lineHeight
          const startY = -(totalHeight / 2) + lineHeight / 2

          lines.forEach((l, lineIndex) => {
            ctx.fillText(l, radius * 0.55, startY + lineIndex * lineHeight)
          })
          
          ctx.restore()
        }

        ctx.restore()

        ctx.beginPath()
        ctx.arc(center, center, 10, 0, 2 * Math.PI)
        ctx.setFillStyle('#fff')
        ctx.fill()

        ctx.draw()

        if (progress < 1) {
          setTimeout(animate, 16)
        } else {
          this.setData({ isSpinning: false })
          this.triggerEvent('result', { item: items[randomIndex], index: randomIndex })
        }
      }

      animate()
    }
  }
})