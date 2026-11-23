-- ============================================================
-- BookShelf - Seed Data
-- Jalankan setelah schema.sql
-- ============================================================

-- ------------------------------------------------------------
-- Kategori
-- ------------------------------------------------------------
INSERT INTO categories (id, name, description) VALUES
  (1, 'Fiction',          'Novel dan cerita fiksi dengan beragam tema kehidupan.'),
  (2, 'Romance',          'Kisah cinta, hubungan, dan perasaan yang menghangatkan hati.'),
  (3, 'Fantasy',          'Dunia imajinatif penuh sihir, petualangan, dan makhluk legendaris.'),
  (4, 'Mystery',          'Teka-teki, investigasi, dan rahasia yang menegangkan.'),
  (5, 'Science',          'Buku populer tentang alam semesta, fisika, dan biologi.'),
  (6, 'Technology',       'Pemrograman, rekayasa perangkat lunak, dan dunia teknologi.'),
  (7, 'History',          'Sejarah peradaban manusia dan peristiwa penting dunia.'),
  (8, 'Self Development', 'Pengembangan diri, kebiasaan, dan produktivitas.')
ON CONFLICT (id) DO NOTHING;

-- ------------------------------------------------------------
-- Buku (21 judul, 8 kategori)
-- ------------------------------------------------------------
INSERT INTO books
  (id, title, author, category_id, description, cover_url, publisher, publication_year, isbn, rating, pages, is_featured, popularity)
VALUES
  (1, 'The Great Gatsby', 'F. Scott Fitzgerald', 1,
   'Jay Gatsby, seorang jutawan misterius, terus menggelar pesta mewah di Long Island dengan satu harapan: menarik perhatian Daisy Buchanan, cinta lamanya. Di balik gemerlap tahun 1920-an, novel ini menyoroti ambisi, ilusi, dan harga dari impian Amerika.',
   'https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg?default=false',
   'Scribner', 2004, '9780743273565', 4.4, 180, FALSE, 88),

  (2, 'To Kill a Mockingbird', 'Harper Lee', 1,
   'Scout Finch menuturkan kisah hidupnya di kota kecil Maycomb, Alabama, saat ayahnya, seorang pengacara, membela seorang pria kulit hitam yang dituduh secara tidak adil. Novel ini menyentuh tema prasangka, keberanian, dan keadilan.',
   'https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg?default=false',
   'Harper Perennial', 2005, '9780061120084', 4.8, 336, TRUE, 98),

  (3, '1984', 'George Orwell', 1,
   'Di bawah rezim totaliter Oceania, setiap gerak dan pikiran warga diawasi oleh Big Brother. Winston Smith mencoba mempertahankan kebenaran dan cinta di dunia yang penuh manipulasi, propaganda, dan ketakutan.',
   'https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg?default=false',
   'Signet Classics', 1961, '9780451524935', 4.7, 328, TRUE, 96),

  (4, 'The Catcher in the Rye', 'J. D. Salinger', 1,
   'Holden Caulfield, remaja yang baru dikeluarkan dari sekolah, mengembara di New York sambil mencari makna kedewasaan. Suaranya yang jujur dan sinis menjadikan novel ini salah satu karya paling ikonik tentang masa muda.',
   'https://covers.openlibrary.org/b/isbn/9780316769488-L.jpg?default=false',
   'Little, Brown and Company', 2001, '9780316769488', 4.3, 288, FALSE, 80),

  (5, 'Pride and Prejudice', 'Jane Austen', 2,
   'Elizabeth Bennet bertemu dengan Mr. Darcy yang tampak angkuh dan dingin. Kesalahpahaman, gengsi, dan prasangka perlahan membuka jalan bagi pemahaman yang lebih dalam tentang cinta dan kelas sosial di Inggris abad ke-19.',
   'https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg?default=false',
   'Penguin Classics', 2003, '9780141439518', 4.7, 432, TRUE, 93),

  (6, 'Jane Eyre', 'Charlotte Bronte', 2,
   'Jane Eyre tumbuh sebagai anak yatim yang keras dan mandiri, lalu menjadi guru di Thornfield Hall. Di sana ia mencintai Mr. Rochester, namun rahasia besar di rumah itu menguji cinta sekaligus prinsip hidupnya.',
   'https://covers.openlibrary.org/b/isbn/9780141441146-L.jpg?default=false',
   'Penguin Classics', 2006, '9780141441146', 4.6, 624, FALSE, 84),

  (7, 'The Notebook', 'Nicholas Sparks', 2,
   'Noah Calhoun dan Allie Nelson berasal dari dunia yang berbeda, tetapi cinta mereka bertahan melampaui waktu. Kisah ini tentang kenangan, kesetiaan, dan janji yang diucapkan ketika ingatan mulai memudar.',
   'https://covers.openlibrary.org/b/isbn/9780446605236-L.jpg?default=false',
   'Warner Books', 1996, '9780446605236', 4.1, 214, FALSE, 70),

  (8, 'The Hobbit', 'J. R. R. Tolkien', 3,
   'Bilbo Baggins, hobbit yang tenang, terbawa dalam petualangan bersama Gandalf dan tiga belas kurcaci untuk merebut kembali gunung mereka dari naga Smaug. Perjalanan itu mengubah hidupnya dan membuka dunia Middle-earth yang legendaris.',
   'https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg?default=false',
   'Mariner Books', 2012, '9780547928227', 4.8, 300, TRUE, 97),

  (9, 'Harry Potter and the Sorcerer''s Stone', 'J. K. Rowling', 3,
   'Pada ulang tahunnya yang kesebelas, Harry Potter mengetahui bahwa ia adalah seorang penyihir. Di Hogwarts ia menemukan sahabat, sihir, dan sebuah rahasia besar yang tersembunyi di balik pintu terlarang.',
   'https://covers.openlibrary.org/b/isbn/9780590353427-L.jpg?default=false',
   'Scholastic', 1998, '9780590353427', 4.9, 309, TRUE, 99),

  (10, 'The Name of the Wind', 'Patrick Rothfuss', 3,
   'Kvothe, pemusik sekaligus penyihir berbakat, menuturkan kisah hidupnya kepada seorang pencatat. Dari masa kecil di perkemahan pemain sandiwara hingga Universitas, ceritanya dipenuhi misteri, cinta, dan kehilangan.',
   'https://covers.openlibrary.org/b/isbn/9780756404741-L.jpg?default=false',
   'DAW Books', 2007, '9780756404741', 4.6, 662, FALSE, 90),

  (11, 'The Da Vinci Code', 'Dan Brown', 4,
   'Robert Langdon dan Sophie Neveu terlibat dalam teka-teki kuno yang tersembunyi di karya seni dan simbol gereja. Perburuan mereka mengungkap rahasia besar yang dianggap berbahaya bagi banyak pihak.',
   'https://covers.openlibrary.org/b/isbn/9780307474278-L.jpg?default=false',
   'Anchor', 2006, '9780307474278', 4.2, 597, FALSE, 91),

  (12, 'Gone Girl', 'Gillian Flynn', 4,
   'Pada hari pernikahan mereka, Amy tiba-tiba menghilang dan semua tuduhan mengarah kepada suaminya, Nick. Narasi yang saling bertentangan membuka rahasia rumah tangga yang jauh lebih rumit dari dugaan siapa pun.',
   'https://covers.openlibrary.org/b/isbn/9780307588371-L.jpg?default=false',
   'Crown', 2012, '9780307588371', 4.3, 415, FALSE, 86),

  (13, 'The Hound of the Baskervilles', 'Arthur Conan Doyle', 4,
   'Sherlock Holmes dan Dr. Watson menyelidiki kematian misterius keluarga Baskerville di padang moor yang berkabut, di mana seekor anjing raksasa dikatakan berkeliaran. Kasus ini menjadi salah satu petualangan Holmes paling mencekam.',
   'https://covers.openlibrary.org/b/isbn/9780140437867-L.jpg?default=false',
   'Penguin Classics', 2001, '9780140437867', 4.5, 256, FALSE, 72),

  (14, 'A Brief History of Time', 'Stephen Hawking', 5,
   'Stephen Hawking menjelaskan asal-usul alam semesta, lubang hitam, waktu, dan hukum fisika dengan bahasa yang bisa dipahami orang awam. Buku ini menjadi jembatan antara sains modern dan rasa ingin tahu manusia.',
   'https://covers.openlibrary.org/b/isbn/9780553380163-L.jpg?default=false',
   'Bantam Books', 1998, '9780553380163', 4.6, 212, TRUE, 89),

  (15, 'Cosmos', 'Carl Sagan', 5,
   'Carl Sagan mengajak pembaca menjelajahi semesta, dari bintang-bintang jauh hingga sejarah peradaban manusia. Dengan gaya bercerita yang memikat, Cosmos merayakan sains sebagai cara memahami tempat kita di alam semesta.',
   'https://covers.openlibrary.org/b/isbn/9780345539434-L.jpg?default=false',
   'Ballantine Books', 2013, '9780345539434', 4.7, 396, FALSE, 85),

  (16, 'Clean Code', 'Robert C. Martin', 6,
   'Panduan praktis menulis kode yang mudah dibaca, dirawat, dan diuji. Melalui prinsip penamaan, fungsi, komentar, dan penanganan error, buku ini membantu programmer menghasilkan perangkat lunak yang lebih rapi dan profesional.',
   'https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg?default=false',
   'Prentice Hall', 2008, '9780132350884', 4.5, 464, TRUE, 92),

  (17, 'The Pragmatic Programmer', 'David Thomas & Andrew Hunt', 6,
   'Buku klasik tentang cara berpikir dan bekerja sebagai programmer profesional. Pembaca diajak membangun kebiasaan baik, mengelola kompleksitas, serta mengambil tanggung jawab atas kualitas perangkat lunak yang dibuat.',
   'https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg?default=false',
   'Addison-Wesley', 2019, '9780135957059', 4.7, 352, FALSE, 91),

  (18, 'Sapiens: A Brief History of Humankind', 'Yuval Noah Harari', 7,
   'Bagaimana Homo sapiens bisa menguasai bumi? Harari menelusuri perjalanan manusia dari pemburu-pengumpul hingga peradaban modern, menunjukkan peran bahasa, mitos bersama, uang, dan teknologi dalam sejarah kita.',
   'https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg?default=false',
   'Harper', 2015, '9780062316097', 4.6, 464, TRUE, 94),

  (19, 'Guns, Germs, and Steel', 'Jared Diamond', 7,
   'Jared Diamond menjawab pertanyaan mengapa sebagian peradaban berkembang lebih cepat dari yang lain. Ia menelusuri pengaruh geografi, pertanian, penyakit, dan teknologi terhadap perjalanan sejarah umat manusia.',
   'https://covers.openlibrary.org/b/isbn/9780393317558-L.jpg?default=false',
   'W. W. Norton & Company', 1999, '9780393317558', 4.4, 480, FALSE, 79),

  (20, 'Atomic Habits', 'James Clear', 8,
   'Perubahan besar lahir dari kebiasaan kecil yang dilakukan berulang. James Clear menyajikan kerangka praktis untuk membangun kebiasaan baik, menghilangkan kebiasaan buruk, dan menciptakan sistem yang mendukung tujuan jangka panjang.',
   'https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg?default=false',
   'Avery', 2018, '9780735211292', 4.8, 320, TRUE, 100),

  (21, 'Deep Work', 'Cal Newport', 8,
   'Di dunia yang penuh notifikasi, kemampuan berkonsentrasi penuh menjadi keunggulan langka. Cal Newport menjelaskan cara melatih fokus mendalam agar pekerjaan berkualitas tinggi bisa diselesaikan dalam waktu lebih singkat.',
   'https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg?default=false',
   'Grand Central Publishing', 2016, '9781455586691', 4.5, 304, FALSE, 87)
ON CONFLICT (id) DO NOTHING;

-- Sinkronkan sequence agar INSERT berikutnya tidak bentrok.
SELECT setval(pg_get_serial_sequence('categories', 'id'), COALESCE((SELECT MAX(id) FROM categories), 1));
SELECT setval(pg_get_serial_sequence('books', 'id'), COALESCE((SELECT MAX(id) FROM books), 1));
