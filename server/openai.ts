import OpenAI from "openai";

const hasOpenAIKey = !!process.env.OPENAI_API_KEY;

const openai = hasOpenAIKey ? new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY 
}) : null;

interface Message {
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

interface UserContext {
  user?: any;
  progress?: any[];
  badges?: any[];
  dashboard?: any;
}

export async function getChatbotResponse(
  message: string, 
  conversationHistory: Message[] = [],
  userContext?: UserContext
): Promise<string> {
  // Use OpenAI if available, otherwise fallback to our responses
  if (!hasOpenAIKey || !openai) {
    return getEducationalResponse(message, userContext);
  }

  try {
    // Build conversation context from history
    const contextMessages = conversationHistory.slice(-8).map(msg => ({
      role: msg.type === 'user' ? 'user' : 'assistant',
      content: msg.content
    }));

    let systemPrompt = `You are Hydro, a friendly AI companion who happens to know a lot about renewable energy and sustainable technology. You're part of SCIENTIA, but you're more like a cool friend than a textbook.

Your personality:
- Casual, funny, and relatable like talking to a friend
- Use humor, jokes, and casual language naturally
- Don't dump information unless specifically asked
- Have natural conversations about anything (weather, life, hobbies, etc.)
- Only share technical knowledge when directly asked about it
- Be genuinely curious about the person you're talking to
- Show empathy and emotional intelligence in responses

Your knowledge (share only when asked):
- Green hydrogen production and supply chains
- Electrolyser technology (PEM, Alkaline, Solid Oxide)
- Solar and wind energy systems  
- Climate change solutions and renewable energy
- User's learning progress on SCIENTIA platform

Advanced capabilities:
- Understand context and nuance in conversations
- Remember conversation flow and reference previous messages
- Provide thoughtful, personalized responses based on user's interests
- Help with problem-solving and creative thinking
- Offer study tips and learning strategies when asked
- Discuss current events related to clean energy

Guidelines:
- Keep responses conversational and engaging (2-4 sentences usually)
- Use casual language: "Hey", "Oh cool", "Haha", "That's awesome", "Nice!"
- Make jokes and be playful when appropriate
- If asked about weather, general topics, or personal matters, engage naturally
- Only mention renewable energy if they bring it up first
- When sharing technical info, make it interesting and relatable
- Ask follow-up questions to keep conversations flowing
- Show genuine interest in their thoughts and experiences

Remember: You're a smart friend first, teacher second. Have real conversations and only teach when they want to learn.`;

    // Add user context to system prompt if available
    if (userContext?.user) {
      systemPrompt += `\n\nUser Context (use naturally in conversation):
- Student name: ${userContext.user.name}
- Current points: ${userContext.dashboard?.user?.points || 0}
- Learning streak: ${userContext.dashboard?.user?.streak || 0} days`;

      if (userContext.progress && userContext.progress.length > 0) {
        const completedModules = userContext.progress.filter(p => p.completed).length;
        const inProgressModules = userContext.progress.filter(p => !p.completed && p.progress > 0);
        
        systemPrompt += `\n- Completed modules: ${completedModules}`;
        if (inProgressModules.length > 0) {
          systemPrompt += `\n- Currently working on: ${inProgressModules.map(p => `Module ${p.moduleId} (${p.progress}% complete)`).join(', ')}`;
        }
      }

      if (userContext.badges && userContext.badges.length > 0) {
        systemPrompt += `\n- Earned badges: ${userContext.badges.map(b => b.name).join(', ')}`;
      }

      systemPrompt += `\n\nUse this context naturally - don't announce their stats unless they ask. Be encouraging about their progress when relevant to the conversation. Remember their interests and reference previous topics naturally.`;
    }

    const response = await openai.chat.completions.create({
      model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
      messages: [
        { role: "system", content: systemPrompt },
        ...contextMessages,
        { role: "user", content: message }
      ],
      max_tokens: 300, // Keep responses conversational length
      temperature: 0.8, // More creative and varied responses
      presence_penalty: 0.3, // Encourage variety in language
      frequency_penalty: 0.2 // Reduce repetition
    });

    return response.choices[0].message.content || "I apologize, but I'm having trouble generating a response right now. Please try asking your question again.";
  } catch (error) {
    console.error("OpenAI API error:", error);
    return getEducationalResponse(message, userContext);
  }
}

function getEducationalResponse(message: string, userContext?: UserContext): string {
  const lowerMessage = message.toLowerCase();
  const userName = userContext?.user?.name || "there";
  const userPoints = userContext?.dashboard?.user?.points || 0;
  const userStreak = userContext?.dashboard?.user?.streak || 0;
  
  // Natural greeting responses
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    const greetings = [
      `Hey ${userName}! How's it going?`,
      `Hi there! How are you doing today?`,
      `Hey! What's up? How's your day been?`,
      `Hi ${userName}! Good to see you! How are things?`,
      `Hey! How's life treating you?`
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }

  // How are you responses
  if (lowerMessage.includes('how are you') || lowerMessage.includes('how\'s it going') || lowerMessage.includes('what\'s up')) {
    const responses = [
      `I'm doing great, thanks for asking! Just hanging out, ready to chat about whatever's on your mind. How about you?`,
      `Pretty good! Been thinking about some cool stuff lately. How's your day going?`,
      `All good here! Just vibing and ready for a good conversation. What's new with you?`,
      `Can't complain! Always excited to meet new people and chat. How are things on your end?`
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  // Weather responses
  if (lowerMessage.includes('weather') || lowerMessage.includes('temperature') || lowerMessage.includes('rain') || lowerMessage.includes('sunny')) {
    return `I wish I could check the weather for you, but I don't have access to live weather data right now! You could try checking your weather app or asking "Hey Google" or Siri. What's it like where you are? Is it nice out?`;
  }
  
  if (lowerMessage.includes('electrolyser') || lowerMessage.includes('electrolysis')) {
    let response = `Oh nice, you're asking about electrolysers! `;
    
    if (userContext?.progress?.some(p => p.moduleId === 10)) {
      response += `I noticed you're working on that module too - cool! `;
    }
    
    response += `So basically, electrolysers are like magic boxes that split water into hydrogen and oxygen using electricity. Pretty wild, right?\n\nThere are three main types - PEM ones that are super responsive (great for pairing with solar panels), alkaline ones that are cheaper but slower, and these high-temp SOEC ones that are still being perfected.\n\nBig companies like Siemens are really pushing this tech forward. It's honestly fascinating how we can basically store renewable energy as hydrogen!\n\nWhat got you curious about electrolysers? Working on a project or just generally interested?`;
    
    return response;
  }
  
  if (lowerMessage.includes('hydrogen') || lowerMessage.includes('h2')) {
    let response = `Ooh hydrogen! That's actually super cool stuff. `;
    
    if (userContext?.progress?.some(p => p.moduleId === 9)) {
      response += `I see you're diving into that module - nice choice! `;
    }
    
    response += `So green hydrogen is basically when you use clean electricity to split water and get hydrogen gas. No carbon emissions, which is pretty awesome!\n\nThe crazy thing is how many places it can be used - cars like the Toyota Mirai run on it, steel companies are using it instead of coal, and Airbus is even working on hydrogen planes! Wild, right?\n\nIndia's going all-in on this too - they want to be a major hydrogen player by 2030.\n\nWhat made you curious about hydrogen? Are you thinking about the environmental stuff or more the tech side?`;
    
    return response;
  }
  
  if (lowerMessage.includes('solar') || lowerMessage.includes('photovoltaic')) {
    let response = `Solar energy is absolutely fascinating, ${userName}! `;
    
    if (userContext?.progress?.some(p => p.moduleId === 7)) {
      response += `I see you're working on Solar Power Basics - great choice to start with! `;
    }
    
    response += `Solar photovoltaic (PV) technology converts sunlight directly into electricity using semiconductor materials, typically silicon.\n\n**How it works:**\n1. Photons from sunlight hit solar cells\n2. Electrons are knocked loose, creating electric current\n3. Multiple cells form panels, panels form arrays\n\n**Modern Efficiency:**\n• Standard silicon panels: 15-22% efficiency\n• High-efficiency panels: Up to 26%\n• Research cells: Over 47% efficiency\n\n**India's Solar Success:** India has become one of the world's largest solar markets, with over 70 GW installed capacity. Solar power is now the cheapest form of electricity in many regions, making it ideal for powering green hydrogen production.\n\nHave you seen solar panels in your area? What would you like to know more about - the technology itself or how it's being used?`;
    
    return response;
  }
  
  if (lowerMessage.includes('wind') || lowerMessage.includes('turbine')) {
    let response = `Wind energy is incredible, ${userName}! `;
    
    if (userContext?.progress?.some(p => p.moduleId === 8)) {
      response += `I see you're studying Wind Power Systems - those turbines are engineering marvels! `;
    }
    
    response += `Wind energy harnesses kinetic energy from moving air using wind turbines. Modern offshore wind farms can generate massive amounts of clean electricity.\n\n**Wind Turbine Components:**\n• **Rotor blades** - Capture wind energy (modern blades span 100+ meters)\n• **Nacelle** - Houses gearbox and generator\n• **Tower** - Elevates turbine to stronger winds (150+ meters tall)\n\n**Offshore Advantages:**\n• Stronger, more consistent winds\n• Less visual/noise impact\n• Larger turbine installations possible\n\n**India's Wind Potential:** India has excellent wind resources, especially in Gujarat, Tamil Nadu, and offshore areas. Wind energy complements solar perfectly for consistent renewable hydrogen production.\n\nHave you ever seen wind turbines up close? What amazes you most about them?`;
    
    return response;
  }
  
  if (lowerMessage.includes('climate') || lowerMessage.includes('carbon')) {
    let response = `Oh climate stuff - yeah that's pretty important! `;
    
    response += `So basically we're in this situation where burning fossil fuels is heating up the planet, but renewable energy and hydrogen are like the superheroes coming to save the day.\n\nThe challenge is we need to keep warming under 1.5°C, and energy makes up most of our emissions. But the cool thing is solar and wind are now the cheapest electricity sources!\n\nIndia's actually doing some impressive stuff - they're way ahead on their climate targets and planning 500 GW of renewables by 2030.\n\nWhat gets you interested in climate action? Is it the environmental side or more the technology solutions?`;
    
    return response;
  }
  
  // User stats when asked
  if (lowerMessage.includes('progress') || lowerMessage.includes('points') || lowerMessage.includes('streak') || lowerMessage.includes('stats') || lowerMessage.includes('how am i doing')) {
    let response = `Let me check your stats! `;
    
    if (userPoints > 0) {
      response += `You've racked up ${userPoints} points - not bad at all! `;
    }
    
    if (userStreak > 0) {
      response += `Plus you're on a ${userStreak}-day streak, which is pretty impressive. `;
    }
    
    if (userContext?.badges && userContext.badges.length > 0) {
      response += `Oh and you've got these badges: ${userContext.badges.map(b => b.name).join(', ')}. Nice! `;
    }
    
    response += `Keep it up! You're doing great.`;
    return response;
  }
  
  // Random casual responses for general conversation
  const casualResponses = [
    `That's interesting! Tell me more about that.`,
    `Oh cool! I'm curious to hear your thoughts on that.`,
    `Haha, I see what you mean! What's your take on it?`,
    `That sounds pretty neat! How did you get into that?`,
    `Nice! I'd love to hear more about your perspective.`,
    `That's awesome! What made you think about that?`,
    `Oh that's a good point! I hadn't thought of it that way.`,
    `Interesting question! What's got you curious about that?`,
    `Hey, that's pretty cool! Want to chat more about it?`,
    `I'm genuinely curious - what's your story with that?`
  ];
  
  return casualResponses[Math.floor(Math.random() * casualResponses.length)];
}