import { config } from 'dotenv';
config();

import '@/ai/flows/answer-bus-questions.ts';
import '@/ai/flows/retrieve-booking-details.ts';
import '@/ai/flows/recommend-routes-and-buses.ts';