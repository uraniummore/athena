const testCharacter = {
  name: "Chen Liang",
  race: "Human (Cursed Soul)",
  background: "Psychic",
  height: 155,
  weight: 50,
  age: 231,
  stats: {
    base: {
      strength: 4,
      dexterity: 7,
      constitution: 4,
      perception: 5,
      intelligence: 7,
      charisma: 8,
    },
    secondary: {
      actionPoints: 8.5,
      unarmedPower: 2,
      initiative: 12,
      carryingCapacity: 20,
      regenerationPower: 1.3,
    },
  },
  resistances: {
    poison: 20,
    psychic: 20,
  },
  resources: {
    health: {
      base: 32,
      current: 32,
    },
    tempHealth: {
      base: 0,
      current: 32,
      modifiers: {
        undeadFortitude: 32,
      },
    },
    energy: {
      base: 35,
      current: 85,
      modifiers: {
        artifacts: 50,
      },
    },
    clericPoints: {
      active: true,
      max: 32,
      current: 35,
      modifiers: {
        artifacts: 4,
      },
    },
  },
  customStats: {
    humanity: 3,
  },
  skillCategories: {
    physical: {
      name: "Physical",
      skills: {
        athletics: {
          name: "Athletics",
          base: 21,
          modifiers: {
            creation: 0,
          },
        },
        acrobatics: {
          name: "Acrobatics",
          base: 27,
          modifiers: {
            creation: 0,
          },
        },
        stealth: {
          name: "Stealth",
          base: 29,
          modifiers: {
            creation: 0,
          },
        },
        sleightOfHand: {
          name: "Sleight of Hand",
          base: 33,
          modifiers: {
            creation: -20,
          },
        },
        lockpicking: {
          name: "Lockpicking",
          base: 29,
          modifiers: {
            creation: -20,
          },
        },
        trapDisarmament: {
          name: "Trap Disarmament",
          base: 29,
          modifiers: {
            creation: -20,
          },
        },
        riding: {
          name: "Riding",
          base: 27,
          modifiers: {
            creation: 0,
          },
        },
      },
    },
    mental: {
      name: "Mental",
      skills: {
        bureaucracy: {
          name: "Bureaucracy",
          base: 35,
          modifiers: {
            creation: 10,
          },
        },
        medicine: {
          name: "Medicine",
          base: 29,
          modifiers: {
            creation: 30,
          },
        },
        survival: {
          name: "Survival",
          base: 27,
          modifiers: {
            creation: -10,
          },
        },
        history: {
          name: "History",
          base: 29,
          modifiers: {
            creation: -20,
          },
        },
        science: {
          name: "Science",
          base: 29,
          modifiers: {
            creation: 0,
          },
        },
        engineering: {
          name: "Engineering",
          base: 37,
          modifiers: {
            creation: -30,
          },
        },
        analysis: {
          name: "Analysis",
          base: 29,
          modifiers: {
            creation: 0,
          },
        },
      },
    },
    social: {
      name: "Social",
      skills: {
        persuasion: {
          name: "Persuasion",
          base: 37,
          modifiers: {
            creation: 20,
          },
        },
        intimidationSocial: {
          name: "Intimidation (Social)",
          base: 35,
          modifiers: {
            creation: 20,
          },
        },
        intimidationPhysical: {
          name: "Intimidation (Physical)",
          base: 29,
          modifiers: {
            creation: -20,
          },
        },
        oratorical: {
          name: "Oratorical",
          base: 35,
          modifiers: {
            creation: -10,
          },
        },
        trade: {
          name: "Trade",
          base: 37,
          modifiers: {
            creation: -30,
          },
        },
        subterfuge: {
          name: "Subterfuge",
          base: 35,
          modifiers: {
            creation: -30,
          },
        },
        empathy: {
          name: "Empathy",
          base: 31,
          modifiers: {
            creation: 30,
          },
        },
      },
    },
    crafts: {
      name: "Crafts",
      skills: {},
    },
  },
  combatCategories: {
    martial: {
      name: "Martial",
      skills: {
        oneHanded: {
          name: "One Handed",
          base: 35,
          modifiers: {
            creation: -30,
          },
        },
        twoHanded: {
          name: "Two Handed",
          base: 34,
          modifiers: {
            creation: 50,
          },
        },
        bows: {
          name: "Bows",
          base: 25,
          modifiers: {
            creation: -20,
          },
        },
        crossbows: {
          name: "Crossbows",
          base: 34,
          modifiers: {
            creation: -20,
          },
        },
        firearms: {
          name: "Firearms",
          base: 31,
          modifiers: {
            creation: 30,
          },
        },
        unarmed: {
          name: "Unarmed",
          base: 47,
          modifiers: {
            creation: -40,
          },
        },
        thrown: {
          name: "Thrown",
          base: 22,
          modifiers: {
            creation: -10,
          },
        },
      },
    },
    mystical: {
      name: "Mystical",
      skills: {
        arcane: {
          name: "Arcane",
          base: 33,
          modifiers: {
            creation: 0,
          },
        },
        divine: {
          name: "Thaumaturgy",
          base: 35,
          modifiers: {
            creation: 70,
          },
        },
        natural: {
          name: "Spiritualism",
          base: 29,
          modifiers: {
            creation: 0,
          },
        },
      },
    },
    castingPaths: {
      name: "Casting Paths",
      skills: {
        darkMagic: {
          name: "Dark Magic",
          base: 30,
          modifiers: {
            creation: 70,
          },
        },
      },
    },
  },
}

export default testCharacter

