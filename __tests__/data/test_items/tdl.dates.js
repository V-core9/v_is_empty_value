const tdlStrings = [
  //! DATES
  //? Not  empty array : isEmpty >> false
  {
    uid: 'TI:028',
    input: Date.now(),
    expect: false,
    nestExpect: false
  },

  //? Not  empty array : isEmpty >> false
  {
    uid: 'TI:029',
    input: new Date(),
    expect: false,
    nestExpect: false
  }
]

module.exports = tdlStrings
