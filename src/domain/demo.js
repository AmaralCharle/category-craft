import { Category } from './category.js';

function logEvents(events, title) {
  console.log(`\n== ${title} ==`);
  for (const evt of events) {
    const { eventType, categoryId, timestamp, details } = evt.toJSON();
    console.log(`${eventType} | category=${categoryId} | at=${timestamp}`);
    console.log('  details:', details);
  }
}

function main() {
  const cat = new Category('Books', 'All kinds of books');
  logEvents(cat.getEvents(), 'After creation');

  const serialized = cat.to_dict();
  console.log('\nSerialized:', serialized);
  const reconstructed = Category.from_dict(serialized);
  console.log('Reconstructed equals basic fields:', {
    id: reconstructed.id === cat.id,
    name: reconstructed.name === cat.name,
    description: reconstructed.description === cat.description,
    isActive: reconstructed.isActive === cat.isActive,
  });
  console.log('Reconstructed events length (should be 0):', reconstructed.getEvents().length);

  cat.clearEvents();

  cat.update('Books & Comics', 'Books, comics, and graphic novels');
  cat.deactivate();
  cat.activate();

  logEvents(cat.getEvents(), 'After updates and state changes');
}

main();


