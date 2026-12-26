const tdlBooleans = [
  //! BOOLEANS
  //? true : isEmpty >> false
  {
    uid: 'TI:030',
    input: true,
    expect: false,
    nestExpect: false
  },

  //? false : isEmpty >> false
  {
    uid: 'TI:031',
    input: false,
    expect: false,
    nestExpect: false
  }
]

module.exports = tdlBooleans
