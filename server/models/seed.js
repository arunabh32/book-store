// seed.js
const mongoose = require('mongoose');
const Book = require('./Book') // adjust path to your model
MONGO_URI= 'mongodb://localhost:27017/ReatUser'

const books = [
  { title: 'The Pragmatic Programmer',        author: 'Andrew Hunt',          price: 39.99, stock: 12 },
  { title: 'Clean Code',                       author: 'Robert C. Martin',     price: 34.50, stock: 8  },
  { title: 'The Hobbit',                       author: 'J.R.R. Tolkien',       price: 14.99, stock: 25 },
  { title: 'Dune',                             author: 'Frank Herbert',        price: 18.75, stock: 6  },
  { title: 'Sapiens',                          author: 'Yuval Noah Harari',    price: 22.00, stock: 15 },
  { title: 'Atomic Habits',                    author: 'James Clear',          price: 16.99, stock: 30 },
  { title: 'The Selfish Gene',                 author: 'Richard Dawkins',      price: 12.99, stock: 4  },
  { title: 'Neuromancer',                      author: 'William Gibson',       price: 13.50, stock: 0  },
  { title: 'Deep Work',                        author: 'Cal Newport',          price: 17.25, stock: 11 },
  { title: 'Design Patterns',                  author: 'Erich Gamma',          price: 49.99, stock: 3  },
  { title: 'The Alchemist',                    author: 'Paulo Coelho',         price: 11.99, stock: 20 },
  { title: 'Refactoring',                      author: 'Martin Fowler',        price: 42.00, stock: 7  },
  { title: 'Steve Jobs',                       author: 'Walter Isaacson',      price: 19.99, stock: 9  },
  { title: 'Educated',                         author: 'Tara Westover',        price: 15.50, stock: 5  },
  { title: 'The Silent Patient',               author: 'Alex Michaelides',     price: 14.25, stock: 18 },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    // Optional: wipe existing books so re-running stays idempotent
    await Book.deleteMany({});
    console.log('Cleared existing books');

    const inserted = await Book.insertMany(books);
    console.log(`Inserted ${inserted.length} books`);

    // Show a quick preview
    const preview = inserted.map(b => `${b.title} by ${b.author} — $${b.price}, stock:${b.stock}`);
    console.log(preview.join('\n'));

    await mongoose.disconnect();
    console.log('Done');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

seed();