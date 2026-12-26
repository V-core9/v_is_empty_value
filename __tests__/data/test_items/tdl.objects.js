const tdlObjects = [
  //! OBJECTS
  //? Empty Object : isEmpty >> true
  {
    uid: 'TI:006',
    input: {},
    expect: true,
    nestExpect: true
  },

  //? Not Empty Object : isEmpty >> false
  {
    uid: 'TI:007',
    input: {
      name: '123'
    },
    expect: false,
    nestExpect: false
  },

  //? Empty array : isEmpty >> true
  {
    uid: 'TI:008',
    input: [],
    expect: true,
    nestExpect: true
  },

  //? Not  empty array : isEmpty >> false
  {
    uid: 'TI:009',
    input: ['123', '456'],
    expect: false,
    nestExpect: false
  }
]

module.exports = tdlObjects
