const data = require('../data');

module.exports = function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate');
  const id = Number(req.query.id);
  const episode = data.episodes.find((e) => e.id === id);
  if (!episode) return res.status(404).json({ message: 'Episode not found' });
  res.status(200).json(episode);
};
