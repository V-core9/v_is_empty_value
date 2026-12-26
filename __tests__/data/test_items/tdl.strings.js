const tdlStrings = [
  //! STRING
  //? empty string '' : isEmpty >> true
  {
    uid: 'TI:001',
    input: '',
    expect: true,
    nestExpect: true
  },

  //? "demo_password_123456" : isEmpty >> false
  {
    uid: 'TI:010',
    input: 'demo_password_123456',
    expect: false,
    nestExpect: false
  },

  //? "15987w@#$%#@^" : isEmpty >> false
  {
    uid: 'TI:011',
    input: '15987w@#$%#@^',
    expect: false,
    nestExpect: false
  },

  //? "demo_pasW$@#$3456" : isEmpty >> false
  {
    uid: 'TI:012',
    input: 'demo_pasW$@#$3456',
    expect: false,
    nestExpect: false
  }
]

module.exports = tdlStrings
