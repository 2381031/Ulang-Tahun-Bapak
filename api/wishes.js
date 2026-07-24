const data = require('./data');

module.exports = function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  if (req.method === 'GET') {
    return res.status(200).json(data.wishes);
  }

  if (req.method === 'POST') {
    const { senderName, relation, message } = req.body || {};
    if (!senderName || !message) return res.status(400).json({ message: 'senderName and message required' });
    const wish = { id: `w${Date.now()}`, senderName, relation: relation || '', message, date: new Date().toISOString() };
    data.wishes.unshift(wish);
    return res.status(201).json(wish);
  }

  res.status(405).end();
};
