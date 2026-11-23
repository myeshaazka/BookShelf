require('dotenv').config();

const os = require('os');
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const { pool, isDatabaseConfigured } = require('./config/database');
const bookRoutes = require('./routes/bookRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const favoriteRoutes = require('./routes/favoriteRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// ------------------------------------------------------------
// Health check: dipakai tombol "Uji Koneksi API" di halaman About.
// ------------------------------------------------------------
app.get('/api/health', async (req, res) => {
  if (!isDatabaseConfigured) {
    return res.status(503).json({
      success: false,
      message: 'Database is not configured',
      data: { status: 'degraded', database: 'not_configured' },
    });
  }

  try {
    await pool.query('SELECT 1');
    res.json({
      success: true,
      message: 'BookShelf API is healthy',
      data: {
        status: 'ok',
        database: 'connected',
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('[health] Database tidak tersedia:', error.message);
    res.status(503).json({
      success: false,
      message: 'API is running but database is unavailable',
      data: { status: 'degraded', database: 'disconnected' },
    });
  }
});

// Dokumentasi ringkas endpoint.
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'BookShelf REST API',
    data: {
      version: '1.0.0',
      endpoints: {
        health: 'GET /api/health',
        books: [
          'GET /api/books',
          'GET /api/books/:id',
          'GET /api/books/search?q=keyword',
          'GET /api/books?category=1',
          'POST /api/books',
          'PUT /api/books/:id',
          'DELETE /api/books/:id',
        ],
        categories: ['GET /api/categories', 'GET /api/categories/:id', 'POST /api/categories'],
        favorites: ['GET /api/favorites', 'POST /api/favorites', 'DELETE /api/favorites/:bookId'],
      },
    },
  });
});

// Tolak request data lebih awal jika DATABASE_URL belum diisi.
app.use('/api', (req, res, next) => {
  if (!isDatabaseConfigured) {
    return res.status(503).json({
      success: false,
      message: 'Database is not configured. Set DATABASE_URL in backend/.env.',
    });
  }
  next();
});

app.use('/api/books', bookRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/favorites', favoriteRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

const getLanAddresses = () => {
  const interfaces = os.networkInterfaces();
  const addresses = [];

  Object.values(interfaces).forEach((entries) => {
    (entries || []).forEach((entry) => {
      if (entry.family === 'IPv4' && !entry.internal) {
        addresses.push(entry.address);
      }
    });
  });

  return addresses;
};

app.listen(PORT, '0.0.0.0', () => {
  console.log('\n==============================================');
  console.log('  BookShelf API berjalan');
  console.log('==============================================');
  console.log(`  Lokal       : http://localhost:${PORT}`);
  getLanAddresses().forEach((ip) => {
    console.log(`  Jaringan    : http://${ip}:${PORT}`);
  });
  console.log(`  Health      : http://localhost:${PORT}/api/health`);
  console.log(`  Database    : ${isDatabaseConfigured ? 'DATABASE_URL terisi' : 'DATABASE_URL BELUM DIISI (cek backend/.env)'}`);
  console.log('==============================================\n');
});

const shutdown = async () => {
  console.log('\nMenutup server...');
  await pool.end();
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
