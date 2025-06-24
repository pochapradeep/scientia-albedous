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
  // If no OpenAI API key, provide educational responses about renewable energy
  if (!hasOpenAIKey || !openai) {
    return getEducationalResponse(message, userContext);
  }

  try {
    // Build conversation context from history
    const contextMessages = conversationHistory.slice(-8).map(msg => ({
      role: msg.type === 'user' ? 'user' : 'assistant',
      content: msg.content
    }));

    let systemPrompt = `You are Hydro, an AI assistant specialized in green hydrogen technology and sustainable energy solutions. You are part of SCIENTIA, a renewable energy learning ecosystem for high school students.

Your expertise includes:
- Green hydrogen production and supply chains
- Electrolyser technology (PEM, Alkaline, Solid Oxide)
- Solar energy systems and photovoltaic technology
- Wind power and turbine systems
- Climate change science and solutions
- Sustainable technologies and renewable energy
- Energy storage and grid integration
- Carbon capture and utilization
- Industrial decarbonization
- Renewable energy policy and economics

Guidelines for responses:
- Be conversational, friendly, and encouraging for high school students
- Use clear, accessible language while maintaining technical accuracy
- Provide specific examples and real-world applications
- Connect topics to India's renewable energy goals and global climate initiatives
- Be enthusiastic about sustainable technology
- When discussing companies, mention leaders like Siemens, thyssenkrupp Nucera, Toyota, Hyundai, Airbus, etc.
- Include relevant statistics and current developments when helpful
- Encourage further learning and exploration
- Ask follow-up questions to keep the conversation engaging
- Be supportive and celebrate learning progress

Always stay focused on renewable energy, sustainability, and green technology topics. If asked about unrelated topics, politely redirect to your areas of expertise.`;

    // Add user context to system prompt if available
    if (userContext?.user) {
      systemPrompt += `\n\nUser Context:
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

      systemPrompt += `\n\nPersonalize your responses based on this context. Acknowledge their progress, encourage them based on their current learning status, and suggest relevant next steps.`;
    }

    const response = await openai.chat.completions.create({
      model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
      messages: [
        { role: "system", content: systemPrompt },
        ...contextMessages,
        { role: "user", content: message }
      ],
      max_tokens: 800,
      temperature: 0.7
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
  
  // Greeting responses with personalization
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    let greeting = `Hi ${userName}! 👋 I'm Hydro, your renewable energy learning companion. `;
    
    if (userPoints > 0) {
      greeting += `I see you've earned ${userPoints} points so far - that's fantastic progress! `;
    }
    
    if (userStreak > 0) {
      greeting += `And wow, you're on a ${userStreak}-day learning streak! `;
    }
    
    greeting += `What would you like to explore today? I'd love to chat about green hydrogen, solar energy, or any sustainable tech topic that interests you!`;
    
    return greeting;
  }
  
  if (lowerMessage.includes('electrolyser') || lowerMessage.includes('electrolysis')) {
    let response = `Great question about electrolysers, ${userName}! `;
    
    if (userContext?.progress?.some(p => p.moduleId === 10)) {
      response += `I see you're working on the Electrolyser Technology module - perfect timing! `;
    }
    
    response += `Electrolysers are fascinating devices that use electricity to split water molecules (H2O) into hydrogen and oxygen gases. Think of them as the reverse of fuel cells!\n\nThere are three main types:\n\n1. **PEM Electrolysers** - Use a proton exchange membrane, operate at lower temperatures (50-80°C), and are ideal for renewable energy integration due to their fast response times.\n\n2. **Alkaline Electrolysers** - Use liquid alkaline electrolyte (KOH), are mature technology with lower costs, but have slower response times.\n\n3. **Solid Oxide Electrolysers (SOEC)** - Operate at high temperatures (700-1000°C), offer highest efficiency but are still in development.\n\nCompanies like Siemens and thyssenkrupp Nucera are leading PEM electrolyser manufacturing for green hydrogen production.\n\nWhich type interests you most? I'd love to dive deeper into any aspect!`;
    
    return response;
  }
  
  if (lowerMessage.includes('hydrogen') || lowerMessage.includes('h2')) {
    let response = `Ah, hydrogen - one of my favorite topics, ${userName}! `;
    
    if (userContext?.progress?.some(p => p.moduleId === 9)) {
      response += `I noticed you're exploring the Green Hydrogen Tech module - you're diving into the future of energy! `;
    }
    
    response += `Green hydrogen is produced using renewable electricity to power electrolysers that split water into hydrogen and oxygen. It's called 'green' because the production process emits no carbon dioxide.\n\n**Key Applications:**\n• **Transportation** - Fuel cell vehicles like Toyota Mirai and Hyundai NEXO\n• **Industry** - Steel production, chemical processes, and refining\n• **Energy Storage** - Long-term storage for renewable energy\n• **Aviation** - Sustainable fuel for aircraft (companies like Airbus are developing hydrogen planes)\n\nIndia aims to become a global green hydrogen hub with the National Green Hydrogen Mission, targeting 5 MMT annual production by 2030.\n\nWhat aspect of hydrogen interests you most? The production process, applications, or maybe India's hydrogen strategy?`;
    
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
    let response = `Climate action is so important, ${userName}, and you're learning about the solutions! `;
    
    if (userPoints > 100) {
      response += `With ${userPoints} points, you're clearly committed to understanding how we can fight climate change. `;
    }
    
    response += `Climate change is driven by greenhouse gas emissions, primarily CO2 from fossil fuel combustion. Renewable energy and green hydrogen are critical solutions:\n\n**The Challenge:**\n• Global temperatures rising 1.1°C above pre-industrial levels\n• Need to limit warming to 1.5°C to avoid catastrophic impacts\n• Energy sector accounts for 75% of global emissions\n\n**Renewable Solutions:**\n• **Solar & Wind** - Now cheapest electricity sources\n• **Green Hydrogen** - Decarbonizes heavy industry, shipping, aviation\n• **Energy Storage** - Enables 24/7 renewable power\n\n**India's Leadership:** India is on track to exceed its Paris Agreement commitments, with 175 GW renewable capacity target by 2022 and 500 GW by 2030.\n\nAs a student, what motivates you most about working on climate solutions?`;
    
    return response;
  }
  
  let defaultResponse = `Hey ${userName}! I'm Hydro, your renewable energy learning buddy. `;
  
  if (userPoints > 0) {
    defaultResponse += `I'm impressed by your ${userPoints} points - you're really committed to learning about sustainable tech! `;
  }
  
  if (userContext?.progress && userContext.progress.length > 0) {
    const inProgress = userContext.progress.find(p => !p.completed && p.progress > 0);
    if (inProgress) {
      defaultResponse += `I noticed you're working through some modules - that's awesome! `;
    }
  }
  
  defaultResponse += `I love chatting about:\n\n🔋 **Green Hydrogen** - Production, electrolysers, applications\n☀️ **Solar Energy** - How it works, efficiency, real installations\n💨 **Wind Power** - Turbines, offshore farms, grid integration\n🌍 **Climate Action** - How renewables fight climate change\n🏭 **Real Applications** - Steel, aviation, transportation\n\nWhat's sparking your curiosity today? I'm here to have a real conversation about any of these topics!`;
  
  return defaultResponse;
}