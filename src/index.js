// trilogy-framework-api · Express HTTP wrapper around trilogy-framework-sdk · MIT · AI-Native Solutions
import express from 'express';

const app = express();
app.use(express.json({ limit: '10mb' }));

app.get('/health', (_req, res) => res.json({ ok: true, tool: 'trilogy-framework', version: '1.0.0' }));

app.post('/showTab', async (req, res) => {
  try {
    const { showTab } = await import('@ai-native-solutions/trilogy-framework-sdk');
    const out = typeof showTab === 'function' ? await showTab(req.body) : { error: 'showTab not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/resize', async (req, res) => {
  try {
    const { resize } = await import('@ai-native-solutions/trilogy-framework-sdk');
    const out = typeof resize === 'function' ? await resize(req.body) : { error: 'resize not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/spawnParticle', async (req, res) => {
  try {
    const { spawnParticle } = await import('@ai-native-solutions/trilogy-framework-sdk');
    const out = typeof spawnParticle === 'function' ? await spawnParticle(req.body) : { error: 'spawnParticle not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/draw', async (req, res) => {
  try {
    const { draw } = await import('@ai-native-solutions/trilogy-framework-sdk');
    const out = typeof draw === 'function' ? await draw(req.body) : { error: 'draw not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('trilogy-framework-api listening on :' + PORT));
