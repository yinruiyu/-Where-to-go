import { defineStore } from 'pinia'
import { ref } from 'vue'
import { buildRoles, ROLE_META } from '../data/werewolf.js'

export const useWerewolfStore = defineStore('werewolf', () => {
  const playerCount = ref(6)
  const playerNames = ref([])
  const assignments = ref([])
  const revealed = ref({})
  const phase = ref('setup')
  const nightStep = ref(0)
  const dayStep = ref(0)

  function setup(count, names) {
    playerCount.value = count
    playerNames.value = names
    const roles = buildRoles(count)
    assignments.value = names.map((name, i) => ({
      id: i,
      name,
      role: roles[i],
      meta: ROLE_META[roles[i]]
    }))
    revealed.value = {}
    phase.value = 'reveal'
    nightStep.value = 0
    dayStep.value = 0
  }

  function revealPlayer(id) {
    revealed.value = { ...revealed.value, [id]: true }
  }

  function hideReveal(id) {
    const next = { ...revealed.value }
    delete next[id]
    revealed.value = next
  }

  function hideAllRoles() {
    revealed.value = {}
    phase.value = 'night'
    nightStep.value = 0
  }

  function nextNightPrompt() {
    nightStep.value += 1
  }

  function startDay() {
    phase.value = 'day'
    dayStep.value = 0
  }

  function nextDayPrompt() {
    dayStep.value += 1
  }

  function reset() {
    playerCount.value = 6
    playerNames.value = []
    assignments.value = []
    revealed.value = {}
    phase.value = 'setup'
    nightStep.value = 0
    dayStep.value = 0
  }

  return {
    playerCount,
    playerNames,
    assignments,
    revealed,
    phase,
    nightStep,
    dayStep,
    setup,
    revealPlayer,
    hideReveal,
    hideAllRoles,
    nextNightPrompt,
    startDay,
    nextDayPrompt,
    reset
  }
})
