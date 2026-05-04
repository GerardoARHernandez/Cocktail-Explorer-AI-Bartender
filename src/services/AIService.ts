import { streamText } from 'ai';
import { openRouter } from '../lib/ai';

export default {
    async generateRecipe(prompt: string) {
        const result = streamText({
            model: openRouter('nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free'),
            prompt: prompt,
            system: 'Eres un bartender que tiene 50 años de experiencia. Todo lo que te pidan, debe ser enfocado a recetas de bebidas.'
        })

        return result.textStream;
    }
}