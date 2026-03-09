import { tool } from 'ai'
import { z } from 'zod'

export const dateTime = tool({
    description: "Returns the current time and date. Use this time before any time related task",
    inputSchema: z.object({}),
    execute: async () => {
        return `The current date time in iso format is: ${new Date().toISOString()}`;
    },
})