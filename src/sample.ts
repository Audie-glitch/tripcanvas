import type { Trip } from './types.ts'

function id(prefix: string, n: number): string {
  return `${prefix}-${n}`
}

export function lisbonSample(): Trip {
  return {
    id: id('trip', 1),
    name: 'Lisbon weekend',
    startDate: '2026-09-11',
    endDate: '2026-09-13',
    ideas: [
      {
        id: id('idea', 1),
        title: 'LX Factory',
        note: 'Sunday market if the timing lines up. Good for a loose last morning.',
        url: 'https://lxfactory.com',
      },
      {
        id: id('idea', 2),
        title: 'Time Out Market',
        note: 'Rain backup. Share plates, do not treat it as the whole day.',
        url: '',
      },
      {
        id: id('idea', 3),
        title: 'Belem stretch',
        note: 'Only if the group wants a destination. Pasteis debate optional.',
        url: '',
      },
    ],
    days: [
      {
        id: id('day', 1),
        title: 'Friday',
        date: '2026-09-11',
        cards: [
          {
            id: id('card', 1),
            title: 'Manteigaria, still warm',
            note: 'Chiado counter. Stand up, eat, keep walking.',
            url: '',
          },
          {
            id: id('card', 2),
            title: 'Miradouro da Senhora do Monte',
            note: 'Sunset if legs allow. Quieter than the postcard viewpoints.',
            url: '',
          },
        ],
      },
      {
        id: id('day', 2),
        title: 'Saturday',
        date: '2026-09-12',
        cards: [
          {
            id: id('card', 3),
            title: 'Alfama wander',
            note: 'No route. Follow tiled stairs and laundry lines.',
            url: '',
          },
          {
            id: id('card', 4),
            title: 'Tram 28 or walk the line',
            note: 'Skip the tram if it is packed. The walk is the point.',
            url: '',
          },
          {
            id: id('card', 5),
            title: 'Dinner in Bairro Alto',
            note: 'Book nothing. Peek at menus, sit where it feels right.',
            url: '',
          },
        ],
      },
      {
        id: id('day', 3),
        title: 'Sunday',
        date: '2026-09-13',
        cards: [],
      },
    ],
  }
}
