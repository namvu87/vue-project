// state
const state = {
  title: 'Palee Management System'
}

// getters
const getters = {
  getTitle: (state) => state.title
}

// mutations
const mutations = {
  SET_TITLE(state, title) {
    state.title = title
  }
}

// actions
const actions = {
  setTitle({ commit }, title) {
    commit('SET_TITLE', title)
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
