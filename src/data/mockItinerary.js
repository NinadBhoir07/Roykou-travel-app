export const mockItinerary = {
  destination: 'Paris, France',
  dates: 'March 15-20, 2024',
  days: [
    {
      date: 'March 15',
      day: 'Day 1',
      activities: [
        { time: '9:00 AM', title: 'Eiffel Tower', location: 'Champ de Mars', duration: '2 hours', type: 'attraction' },
        { time: '12:00 PM', title: 'Lunch at Café de Flore', location: 'Saint-Germain', duration: '1 hour', type: 'dining' },
        { time: '2:00 PM', title: 'Seine River Cruise', location: 'Port de la Bourdonnais', duration: '1.5 hours', type: 'activity' },
        { time: '7:00 PM', title: 'Dinner at Le Comptoir', location: '6th Arrondissement', duration: '2 hours', type: 'dining' }
      ]
    },
    {
      date: 'March 16',
      day: 'Day 2',
      activities: [
        { time: '9:30 AM', title: 'Louvre Museum', location: 'Rue de Rivoli', duration: '3 hours', type: 'attraction' },
        { time: '1:00 PM', title: 'Tuileries Garden', location: 'Place de la Concorde', duration: '1 hour', type: 'activity' },
        { time: '3:00 PM', title: 'Champs-Élysées Shopping', location: 'Champs-Élysées', duration: '2 hours', type: 'shopping' },
        { time: '8:00 PM', title: 'French Bistro Experience', location: 'Le Marais', duration: '2 hours', type: 'dining' }
      ]
    },
    {
      date: 'March 17',
      day: 'Day 3',
      activities: [
        { time: '10:00 AM', title: 'Montmartre District', location: 'Montmartre', duration: '2 hours', type: 'attraction' },
        { time: '12:30 PM', title: 'Sacré-Cœur Basilica', location: 'Montmartre', duration: '1 hour', type: 'attraction' },
        { time: '2:30 PM', title: 'Local Café Tour', location: 'Montmartre', duration: '2 hours', type: 'activity' },
        { time: '7:30 PM', title: 'Moulin Rouge Show', location: 'Pigalle', duration: '2.5 hours', type: 'entertainment' }
      ]
    }
  ]
};