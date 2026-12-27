const en = {
  map: {
    navigation: {
      global: 'Global',
      continent: 'Continent',
      country: 'Country',
    },
    style: {
      administrative: 'Administrative',
      default: 'Google',
      travel: 'Travel',
    },
    travel: {
      searchArea: 'Search this area',
      autoSearch: 'Auto',
      filter: {
        title: 'Place Filters',
        feature: 'Feature',
        landmark: 'Landmark',
        unesco: 'UNESCO',
        peak: 'Peak',
        nationalPark: 'National Park',
      },
    },
    pin: {
      settings: 'Pin settings',
      title: {
        country: 'Country Pin',
        capital: 'Capital Pin',
        region: 'Region Pin',
        regionCapital: 'Region Capital Pin',
        place: 'Place Pin',
      },
      subtitle: {
        display: 'Display',
        label: 'Label',
        overlap: 'Overlap',
      },
      display: {
        icon: 'Icon',
        label: 'Text',
        mixed: 'Both',
      },
      label: {
        code: 'Code',
        name: 'Name',
      },
      overlap: {
        smart: 'Smart',
        always: 'Always',
        priority: 'Priority',
      },
    },
    debug: 'Debug',
    zoom: 'Zoom',
  },
} as const;

export default en;
