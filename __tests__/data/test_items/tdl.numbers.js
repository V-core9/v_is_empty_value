const tdlNumbers = [
  //! NUMBER
  //? 35373473452341 : isEmpty >> false
  {
    uid: 'TI:023',
    input: 35373473452341,
    expect: false,
    nestExpect: false
  },

  //? -89919 : isEmpty >> false
  {
    uid: 'TI:024',
    input: -89919,
    expect: false,
    nestExpect: false
  },

  //? 0 : isEmpty >> false
  {
    uid: 'TI:025',
    input: 0,
    expect: false,
    nestExpect: false
  },

  //? -.89919 : isEmpty >> false
  {
    uid: 'TI:026',
    input: -0.89919,
    expect: false,
    nestExpect: false
  },

  //? 11.11 : isEmpty >> false
  {
    uid: 'TI:027',
    input: 11.11,
    expect: false,
    nestExpect: false
  }
]

module.exports = tdlNumbers
