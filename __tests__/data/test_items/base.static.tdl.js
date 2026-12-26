const tdlStaticBase = [
  //? null : isEmpty >> true
  {
    uid: 'TI:002',
    input: null,
    expect: true,
    nestExpect: true
  },

  //? NaN : isEmpty >> false
  {
    uid: 'TI:004',
    input: NaN,
    expect: false,
    nestExpect: false
  },

  //? isNaN : isEmpty >> false
  {
    uid: 'TI:005',
    input: isNaN,
    expect: false,
    nestExpect: false
  }
]

module.exports = tdlStaticBase
