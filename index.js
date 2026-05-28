const express = require('express');
const ytDlp = require('yt-dlp-exec');

const app = express();
const PORT = process.env.PORT || 3000;

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  next();
});

app.get('/ping', (req, res) => res.send('ok'));

app.get('/', async (req, res) => {
  const id = req.query.id;
  if (!id) return res.status(400).json({ error: 'Missing ?id=VIDEO_ID' });

  try {
    const output = await ytDlp(`https://www.youtube.com/watch?v=${id}`, {
      format: 'bestaudio',
      getUrl: true,
      noPlaylist: true,
      noWarnings: true,
    });

    const url = String(output).split('\n').map(l => l.trim()).filter(Boolean)[0];
    if (!url) throw new Error('yt-dlp returned no URL');

    res.json({ url });
  } catch (e) {
    res.status(502).json({ error: e?.message ?? 'Unknown error' });
  }
});

app.listen(PORT, () => console.log(`Tuney proxy on port ${PORT}`));
