import { createServerFn } from '@tanstack/react-start'

const getOnlineStatus = createServerFn().handler(
  (): { online: true } | undefined => {
    const fs = require('node:fs')
    try {
      if (!fs.existsSync(`.cache/online_status.json`)) {
        return
      }
      const res = fs.readFileSync(`.cache/online_status.json`, 'utf8')
      if (res) {
        return JSON.parse(res)['online_status'] as { online: true }
      } else {
        return
      }
    } catch (e) {
      console.error(e)
    }
  },
)

const setOnlineStatus = createServerFn({ method: 'POST' })
  .inputValidator(({ online }: { online: boolean }) => ({ online }))
  .handler(({ data }) => {
    const fs = require('node:fs')
    try {
      if (!fs.existsSync('.cache')) {
        fs.mkdirSync('.cache')
      }
      const storageData = {
        online_status: data,
      }
      const jsonData = JSON.stringify(storageData)
      fs.writeFileSync(`.cache/online_status.json`, jsonData, 'utf8')
    } catch (e) {
      console.error(e)
    }
  })

const removeOnlineStatus = createServerFn({ method: 'POST' }).handler(
  (): void => {
    const fs = require('node:fs')
    if (!fs.existsSync(`.cache/online_status.json`)) {
      return
    }
    const jsonData = fs.readFileSync(`.cache/online_status.json`, 'utf8')
    const data = JSON.parse(jsonData)
    if (data.online_status) {
      fs.writeFileSync(`.cache/online_status.json`, JSON.stringify({}), 'utf8')
    }
  },
)

export { removeOnlineStatus, getOnlineStatus, setOnlineStatus }
