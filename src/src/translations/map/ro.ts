const en = {
  map: {
    navigation: {
      global: 'Glob',
      continent: 'Continent',
      country: 'Țară',
    },
    style: {
      administrative: 'Administrative',
      default: 'Google',
      travel: 'Travel',
    },
    travel: {
      searchArea: 'Caută în această zonă',
      autoSearch: 'Auto',
      filter: {
        title: 'Filtre locații',
        feature: 'Caracteristică',
        landmark: 'Obiectiv turistic',
        unesco: 'UNESCO',
        peak: 'Vârf',
        nationalPark: 'Parc național',
      },
    },
    pin: {
      settings: 'Setări pini',
      title: {
        country: 'Pin țară',
        capital: 'Pin capitală',
        region: 'Pin regiune',
        regionCapital: 'Pin capitală regională',
        place: 'Pin locație',
      },
      subtitle: {
        display: 'Afișare',
        label: 'Etichetă',
        overlap: 'Suprapunere',
      },
      display: {
        icon: 'Icon',
        label: 'Text',
        mixed: 'Ambele',
      },
      label: {
        code: 'Cod',
        name: 'Nume',
      },
      overlap: {
        smart: 'Inteligent',
        always: 'Mereu',
        priority: 'Prioritate',
      },
    },
    debug: 'Depanare',
    zoom: 'Zoom',
  },
} as const;

export default en;
