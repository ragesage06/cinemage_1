import {genkit, Plugin} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {genkitEval} from '@genkit-ai/evaluator';
import next from '@genkit-ai/next';

const plugins: Plugin[] = [
  next({
    // By default, flows are available under `/api/flows`.
  }),
];

if (process.env.NODE_ENV === 'development') {
  plugins.push(genkitEval());
}

if (process.env.GEMINI_API_KEY) {
  plugins.push(googleAI());
}

export const ai = genkit({
  plugins,
  logLevel: 'debug',
  enableTracingAndMetrics: true,
});
