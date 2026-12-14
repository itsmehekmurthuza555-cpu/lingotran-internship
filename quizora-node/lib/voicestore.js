// Voice Translate history: MongoDB Atlas when MONGODB_URI is set, otherwise memory (for local testing).
const KEEP_PER_PLAYER = 50;   // only the latest 50 translations per player are kept

function memoryStore() {
  const rows = [];
  return {
    kind: 'memory',
    async init() {},
    async add(row) {
      rows.push({ ...row, createdAt: new Date() });
      const mine = rows.filter(r => r.player === row.player);
      if (mine.length > KEEP_PER_PLAYER) rows.splice(rows.indexOf(mine[0]), 1);
    },
    async list(player, n) {
      return rows.filter(r => r.player === player).slice(-n).reverse().map(({ player: _p, ...r }) => r);
    },
    async close() {}
  };
}

function mongoStore(uri) {
  const { MongoClient } = require('mongodb');
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 10000, maxPoolSize: 10 });
  let col = null;
  return {
    kind: 'mongodb',
    async init() {
      await client.connect();
      col = client.db(process.env.MONGODB_DB || 'quizora').collection('translations');
      await col.createIndex({ player: 1, createdAt: -1 });
    },
    async add(row) {
      await col.insertOne({ ...row, createdAt: new Date() });
      // keep only each player's latest 50
      const old = await col.find({ player: row.player }, { projection: { _id: 1 } })
        .sort({ createdAt: -1 }).skip(KEEP_PER_PLAYER).toArray();
      if (old.length) await col.deleteMany({ _id: { $in: old.map(o => o._id) } });
    },
    async list(player, n) {
      return col.find({ player }, { projection: { _id: 0, player: 0 } })
        .sort({ createdAt: -1 }).limit(n).toArray();
    },
    async close() { await client.close(); }
  };
}

module.exports = function makeVoiceStore(uri = process.env.MONGODB_URI) {
  return uri ? mongoStore(uri) : memoryStore();
};
