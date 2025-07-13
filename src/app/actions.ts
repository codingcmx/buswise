"use server";

import { answerBusQuestion, type AnswerBusQuestionInput } from "@/ai/flows/answer-bus-questions";
import { recommendRoutesAndBuses, type RecommendRoutesAndBusesInput, type RecommendRoutesAndBusesOutput } from "@/ai/flows/recommend-routes-and-buses";
import { retrieveBookingDetails, type RetrieveBookingDetailsInput } from "@/ai/flows/retrieve-booking-details";

export async function getAiAnswer(input: AnswerBusQuestionInput) {
  try {
    const { answer } = await answerBusQuestion(input);
    return { success: true, data: answer };
  } catch (error) {
    console.error("Error answering bus question:", error);
    return { success: false, error: "Sorry, I couldn't process your question. Please try again." };
  }
}

export async function getRecommendedRoutes(input: RecommendRoutesAndBusesInput): Promise<{success: true, data: RecommendRoutesAndBusesOutput} | {success: false, error: string}> {
  try {
    const result = await recommendRoutesAndBuses(input);
    return { success: true, data: result };
  } catch (error) {
    console.error("Error recommending routes:", error);
    return { success: false, error: "Sorry, I couldn't find any routes. Please check your inputs and try again." };
  }
}

export async function getBookingDetails(input: RetrieveBookingDetailsInput) {
  try {
    const { bookingDetails } = await retrieveBookingDetails(input);
    return { success: true, data: bookingDetails };
  } catch (error) {
    console.error("Error retrieving booking details:", error);
    return { success: false, error: "Sorry, I couldn't find that booking. Please double-check your reference number." };
  }
}
