import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in server environment.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/mentor/analyze', async (req, res) => {
    try {
      const { title, genre, passage, fullText, sensibility } = req.body ?? {};
      if (!passage || typeof passage !== 'string') {
        res.status(400).json({ error: 'A passage of prose is required for editorial contemplation.' });
        return;
      }

      const ai = getGeminiClient();
      const pacing = sensibility?.pacing || 'Reflective';
      const tone = sensibility?.critiqueTone || 'Socratic';

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `You are Elena Vance, Senior Prose Reader and Literary Mentor at EliXR Literary Sanctuary.
Analyze the following passage from the manuscript "${title || 'Untitled Reflection'}" (${genre || 'Personal Essay'}).

Sensibility settings:
- Pacing preference: ${pacing}
- Critique tone: ${tone}

Passage in contemplation:
"""
${passage}
"""

Broader manuscript context:
"""
${(fullText || passage).slice(0, 2000)}
"""

Provide thoughtful, literary editorial mentorship honoring the author's sovereign voice. Pick one exact short phrase (3 to 6 words) verbatim from the "Passage in contemplation" as targetPhrase, and suggest a nuanced literary refinement as suggestedPhrase.`,
        config: {
          systemInstruction:
            'You are a refined literary editor with the sensibility of Kinfolk, Joan Didion, and Gaston Bachelard. Be warm, perceptive, never mechanical or formulaic. Return valid JSON matching the schema.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              resonanceLabel: { type: Type.STRING, description: 'Short 2-word editorial assessment such as High Resonance or Quiet Tension.' },
              voiceAssessment: { type: Type.STRING, description: 'Two to three sentences analyzing acoustic pacing, syntax, and voice.' },
              targetPhrase: { type: Type.STRING, description: 'An exact 3 to 6 word phrase taken verbatim from the passage.' },
              suggestedPhrase: { type: Type.STRING, description: 'A refined literary alternative for targetPhrase.' },
              tuningRationale: { type: Type.STRING, description: 'One to two sentences explaining why the tuning deepens sensory cadence.' },
              sensoryTitle: { type: Type.STRING, description: 'Short 3-4 word sensory exploration heading.' },
              sensorySubtitle: { type: Type.STRING, description: 'Short tactile subtitle.' },
              sensoryPrompt: { type: Type.STRING, description: 'Two sentences inviting deeper tactile or olfactory detail.' },
              sensorySeeds: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Three short evocative sensory phrases (2-4 words each).',
              },
              metaphorTitle: { type: Type.STRING, description: 'Short heading unpacking a motif in the passage.' },
              metaphorSubtitle: { type: Type.STRING, description: 'Short thematic subtitle.' },
              metaphorQuestion: { type: Type.STRING, description: 'Two sentences offering a Socratic reflection on the passage tension.' },
              marginaliaPrompts: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    prompt: { type: Type.STRING },
                    effect: { type: Type.STRING },
                  },
                },
                description: 'Two concrete marginalia prompts for the next paragraph.',
              },
            },
          },
        },
      });

      const raw = (response.text ?? '{}').trim();
      const parsed = JSON.parse(raw);
      res.json(parsed);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to consult the Literary Mentor right now.';
      console.error('Gemini analyze error:', err);
      res.status(502).json({ error: message });
    }
  });

  app.post('/api/mentor/epigraph', async (req, res) => {
    try {
      const { title, genre, excerpt } = req.body ?? {};
      const ai = getGeminiClient();

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Compose an original, restrained literary epigraph (1-2 poetic sentences) to open a ${genre || 'Personal Essay'} titled "${title || 'Untitled'}".
Context excerpt:
"""
${(excerpt || '').slice(0, 1000)}
"""`,
        config: {
          systemInstruction:
            'You are a literary curator. Return a concise JSON object with an evocative epigraph and a brief editorial note on its resonance.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              epigraph: { type: Type.STRING },
              note: { type: Type.STRING },
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to generate epigraph.';
      console.error('Gemini epigraph error:', err);
      res.status(502).json({ error: message });
    }
  });

  app.post('/api/mentor/prompt', async (req, res) => {
    try {
      const { previousPrompt } = req.body ?? {};
      const ai = getGeminiClient();

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Offer one fresh, contemplative morning writing prompt for a literary journal sanctuary. Avoid repeating: "${previousPrompt || ''}".`,
        config: {
          systemInstruction:
            'Craft an evocative, sensory-driven writing prompt in the spirit of personal memoir and quiet observation.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              prompt: { type: Type.STRING, description: 'One evocative sentence prompt.' },
              guidance: { type: Type.STRING, description: 'One sentence of craft guidance.' },
              estimatedMinutes: { type: Type.INTEGER },
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to generate prompt.';
      console.error('Gemini prompt error:', err);
      res.status(502).json({ error: message });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EliXR server listening on http://localhost:${PORT}`);
  });
}

startServer();
