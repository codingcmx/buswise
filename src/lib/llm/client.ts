interface LLMInput {
    businessConfig: any;
    faqs: any[];
    history: string;
    slots: any[];
}

export async function processCallWithLLM(input: LLMInput) {
    // This function would construct the prompt and call the LLM
    // For now, we return mock responses based on simple keyword matching in history
    
    const lastUserMessage = input.history.split('\n').pop() || "";
    const lowerMsg = lastUserMessage.toLowerCase();

    console.log("Processing LLM for:", lowerMsg);

    if (lowerMsg.includes("book") || lowerMsg.includes("schedule") || lowerMsg.includes("appointment")) {
        return {
            intent: "in_progress",
            response_text: "I'd be happy to help you book an appointment. We have openings tomorrow at 9am, 10am, 2pm, and 4pm. Which works best for you?"
        };
    }

    if (lowerMsg.includes("9") || lowerMsg.includes("10") || lowerMsg.includes("2") || lowerMsg.includes("4")) {
        // Extract time roughly
        let time = "9:00 AM";
        if(lowerMsg.includes("10")) time = "10:00 AM";
        if(lowerMsg.includes("2")) time = "2:00 PM";
        if(lowerMsg.includes("4")) time = "4:00 PM";

        // Mock date (tomorrow)
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const dateStr = tomorrow.toISOString().split('T')[0];
        
        return {
            intent: "book",
            proposed_start_time: `${dateStr}T${time.includes('PM') && !time.startsWith('12') ? parseInt(time) + 12 : parseInt(time)}:00:00`,
            proposed_end_time: `${dateStr}T${time.includes('PM') && !time.startsWith('12') ? parseInt(time) + 13 : parseInt(time) + 1}:00:00`,
            service_name: "General Service",
            response_text: `Perfect. I have booked you for ${time}. You will receive a confirmation text shortly. Is there anything else I can help with?`
        };
    }

    // FAQ check (mock)
    if (input.faqs.length > 0) {
        // Very basic mock matching
        const faq = input.faqs.find(f => lowerMsg.includes(f.question.toLowerCase()));
        if (faq) {
            return {
                intent: "general",
                response_text: faq.answer
            };
        }
    }

    return {
        intent: "general",
        response_text: "I am an AI assistant. I can help you book appointments. When would you like to come in?"
    };
}
