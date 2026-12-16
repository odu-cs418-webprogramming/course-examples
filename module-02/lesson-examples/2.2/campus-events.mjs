const events = [
  { id: 1, title: 'React Workshop', category: 'Technology', availableSeats: 12 },
  { id: 2, title: 'Career Fair', category: 'Career', availableSeats: 0 },
  { id: 3, title: 'JavaScript Basics', category: 'Technology', availableSeats: 8 },
];

const selectedCategory = 'Technology';
const visibleEvents = events.filter(event =>
  event.category === selectedCategory && event.availableSeats > 0
);
const eventMessages = visibleEvents.map(({ title, availableSeats }) =>
  `${title}: ${availableSeats} seats available`
);

console.log('Matching events:', eventMessages);
console.log('Selected event:', events.find(event => event.id === 3)?.title);

const updatedEvents = events.map(event =>
  event.id === 1 ? { ...event, availableSeats: event.availableSeats - 1 } : event
);
console.log('Original seats:', events[0].availableSeats);
console.log('Updated seats:', updatedEvents[0].availableSeats);

const enteredSeats = '2';
console.log('Text plus a number:', enteredSeats + 1);
console.log('Converted to a number:', Number(enteredSeats) + 1);
