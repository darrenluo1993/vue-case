import { reactive } from "vue"

export const labState = reactive({
  logs: [],
  removers: [],
  symbolName: null,
  guardEnabled: false,
  guardInstalled: false,
})

export function pushLog(message) {
  labState.logs.unshift(message)
  if (labState.logs.length > 20) {
    labState.logs.length = 20
  }
}
