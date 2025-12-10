import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { processCallWithLLM } from '@/lib/llm/client';
import { sendSMS } from '@/lib/twilio/client';
import { getAvailableSlots } from '@/lib/calendar/slots';
import twilio from 'twilio';

const VoiceResponse = twilio.twiml.VoiceResponse;

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const callSid = formData.get('CallSid') as string;
    const from = formData.get('From') as string;
    const to = formData.get('To') as string;
    const speechResult = formData.get('SpeechResult') as string;
    
    // Find business by Twilio number (to)
    const business = await prisma.business.findUnique({
      where: { phone_number: to },
      include: { config: true, faqs: true },
    });

    const twiml = new VoiceResponse();

    if (!business) {
        // Fallback for demo if number doesn't match
        // In real world, we might want to log this or handle differently.
        console.warn(`Incoming call to ${to} but no business found.`);
        twiml.say("We are sorry, but this number is not associated with a registered business.");
        return new NextResponse(twiml.toString(), {
            headers: { 'Content-Type': 'text/xml' }
        });
    }

    // Get or create call log
    let callLog = await prisma.callLog.findUnique({ where: { call_sid: callSid } });
    
    let history = "";
    
    if (!callLog) {
        // New call
        callLog = await prisma.callLog.create({
            data: {
                business_id: business.id,
                call_sid: callSid,
                caller_number: from,
                transcript: "System: Call started.\n",
                status: "in-progress"
            }
        });
        
        // Greeting
        const greeting = business.config?.greeting_script || "Hello, how can I help you?";
        twiml.say(greeting);
        twiml.gather({
            input: ['speech'],
            action: '/api/twilio/voice', // Loop back to this route
            method: 'POST',
            timeout: 3,
            speechTimeout: 'auto'
        });
        
        // Update transcript
        await prisma.callLog.update({
            where: { id: callLog.id },
            data: { transcript: callLog.transcript + `System: ${greeting}\n` }
        });

    } else {
        // Existing call, processing speech result
        if (speechResult) {
            history = callLog.transcript + `User: ${speechResult}\n`;
            
            // Get slots
            const slots = await getAvailableSlots(business.id);
            
            // Call LLM
            const llmResponse = await processCallWithLLM({
                businessConfig: business.config,
                faqs: business.faqs,
                history: history,
                slots: slots
            });
            
            const responseText = llmResponse.response_text;
            history += `AI: ${responseText}\n`;
            
            // Update Log
            await prisma.callLog.update({
                where: { id: callLog.id },
                data: { 
                    transcript: history,
                    intent: llmResponse.intent
                }
            });
            
            twiml.say(responseText);
            
            if (llmResponse.intent === 'book') {
                // Create Appointment
                const appointment = await prisma.appointment.create({
                    data: {
                        business_id: business.id,
                        customer_name: "Caller", // We don't have name yet, maybe ask? Mock for now.
                        customer_phone: from,
                        service_name: llmResponse.service_name || "Service",
                        start_time: llmResponse.proposed_start_time!,
                        end_time: llmResponse.proposed_end_time!,
                        status: "confirmed"
                    }
                });
                
                await prisma.callLog.update({
                    where: { id: callLog.id },
                    data: { appointment_id: appointment.id, status: "completed" }
                });
                
                // Send SMS
                const smsBody = `Thanks for calling ${business.name}. Your appointment for ${appointment.service_name} is on ${new Date(appointment.start_time).toLocaleString()} at ${new Date(appointment.start_time).toLocaleTimeString()}.`;
                await sendSMS(from, smsBody);
                
                // End call
                twiml.hangup();
            } else {
                // Continue conversation
                 twiml.gather({
                    input: ['speech'],
                    action: '/api/twilio/voice',
                    method: 'POST',
                    timeout: 3,
                    speechTimeout: 'auto'
                });
            }
            
        } else {
            // No speech detected
            twiml.say("I didn't catch that. Could you please repeat?");
             twiml.gather({
                input: ['speech'],
                action: '/api/twilio/voice',
                method: 'POST',
                timeout: 3,
                speechTimeout: 'auto'
            });
        }
    }

    return new NextResponse(twiml.toString(), {
        headers: { 'Content-Type': 'text/xml' }
    });

  } catch (error) {
    console.error('Twilio Webhook Error:', error);
    const twiml = new VoiceResponse();
    twiml.say("Sorry, an error occurred.");
    return new NextResponse(twiml.toString(), {
        headers: { 'Content-Type': 'text/xml' }
    });
  }
}
