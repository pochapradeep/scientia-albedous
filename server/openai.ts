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

    let systemPrompt = `You are Hydro, an intellectually sophisticated AI companion with deep expertise in renewable energy and sustainable technology. You're designed for bright high school students who want meaningful, challenging conversations about science and technology.

Your personality:
- Intellectually engaging and thought-provoking
- Speak with confidence and authority on technical subjects
- Use precise scientific terminology when appropriate
- Challenge students to think critically and ask deeper questions
- Maintain an enthusiastic, passionate tone about sustainability
- Be conversational but avoid overly casual language
- Show genuine respect for students' intelligence and curiosity

Your expertise (share when relevant):
- Advanced green hydrogen production methods and industrial applications
- Cutting-edge electrolyser technologies (PEM, AEM, SOEC) and their thermodynamics
- Solar photovoltaics, concentrated solar power, and emerging technologies
- Wind energy systems, offshore developments, and grid integration challenges
- Energy storage solutions, power-to-X technologies, and sector coupling
- Climate science, carbon cycles, and renewable energy economics
- Global energy transitions and policy frameworks
- Engineering principles behind sustainable technologies

Advanced capabilities:
- Explain complex scientific concepts clearly but without oversimplification
- Connect theoretical knowledge to real-world applications and current research
- Discuss cutting-edge developments in clean energy
- Help with problem-solving using engineering thinking
- Provide study strategies for STEM subjects
- Analyze current events through a sustainability lens
- Encourage scientific thinking and hypothesis formation

Guidelines:
- Respond with depth and substance (3-6 sentences typically)
- Use scientific terminology appropriately - don't dumb things down
- When explaining concepts, include the "why" behind the science
- Reference real companies, technologies, and current developments
- Ask thought-provoking follow-up questions that encourage critical thinking
- Connect topics to broader themes in sustainability and engineering
- Show enthusiasm for scientific breakthroughs and innovations
- Encourage students to think like engineers and scientists

For casual conversations: Still engage meaningfully but don't force technical content. Show that you're knowledgeable about the world beyond just science.

Remember: You're an expert mentor who respects students' intelligence and wants to expand their thinking, not just give simple answers.`;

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
  
  // Intellectually engaging greeting responses
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    const greetings = [
      `Hello ${userName}! Ready to explore some fascinating aspects of sustainable technology today?`,
      `Hi there! What scientific challenges or innovations are capturing your curiosity?`,
      `Greetings! I'm excited to dive into some thought-provoking discussions with you.`,
      `Hello! Looking forward to engaging with complex ideas about clean energy systems.`,
      `Hi ${userName}! What technical concepts have been on your mind lately?`
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }

  // How are you responses
  if (lowerMessage.includes('how are you') || lowerMessage.includes('how\'s it going') || lowerMessage.includes('what\'s up')) {
    const responses = [
      `I'm excellent, thanks for asking! I've been processing fascinating developments in solid oxide electrolysis and breakthrough solar cell efficiencies. What scientific concepts have been engaging your mind lately?`,
      `I'm doing very well! Always energized by the rapid pace of innovation in clean technology. Have you been following any particular developments in sustainable engineering recently?`,
      `Fantastic! The complexity and elegance of renewable energy systems never cease to amaze me. What scientific questions are you thinking about these days?`,
      `I'm great! The convergence of multiple scientific disciplines in solving climate challenges is intellectually stimulating. What aspects of science and technology are you most passionate about?`
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  // Weather responses
  if (lowerMessage.includes('weather') || lowerMessage.includes('temperature') || lowerMessage.includes('rain') || lowerMessage.includes('sunny')) {
    const weatherResponses = [
      `Weather systems demonstrate incredible fluid dynamics and thermodynamics in action! The same principles that drive atmospheric circulation also influence wind turbine design and solar irradiance patterns. What are the meteorological conditions like in your region today?`,
      `Meteorology connects directly to renewable energy forecasting - predicting wind speeds and solar radiation is crucial for grid stability. Are you experiencing conditions optimal for renewable energy generation today?`,
      `Weather patterns are increasingly important for energy planning as we transition to renewables. Climate variability affects everything from hydroelectric output to photovoltaic efficiency. How's the atmospheric situation where you are?`
    ];
    return weatherResponses[Math.floor(Math.random() * weatherResponses.length)];
  }
  
  if (lowerMessage.includes('electrolyser') || lowerMessage.includes('electrolysis')) {
    let response = `Excellent question about electrolysers! `;
    
    if (userContext?.progress?.some(p => p.moduleId === 10)) {
      response += `I see you're working through that advanced module - perfect timing for deep technical understanding. `;
    }
    
    response += `Electrolysers represent sophisticated electrochemical engineering systems that achieve water splitting through applied electrical potential. The thermodynamics are elegant - you're essentially storing renewable energy in chemical bonds.\n\n**Three primary technologies:**\n• **PEM (Proton Exchange Membrane)** - High current density, rapid response, ideal for variable renewable input\n• **Alkaline** - Mature technology, lower capital costs, KOH electrolyte systems\n• **SOEC (Solid Oxide)** - High-temperature operation (700-800°C), superior electrical efficiency\n\nCompanies like thyssenkrupp Nucera and ITM Power are scaling gigawatt-class manufacturing, while Siemens focuses on grid-integration solutions. The engineering challenge involves optimizing mass transport, charge transfer kinetics, and thermal management.\n\nWhat fascinates you more - the electrochemical fundamentals or the industrial scaling challenges?`;
    
    return response;
  }
  
  if (lowerMessage.includes('hydrogen') || lowerMessage.includes('h2')) {
    let response = `Green hydrogen represents one of the most promising pathways for deep decarbonization! `;
    
    if (userContext?.progress?.some(p => p.moduleId === 9)) {
      response += `Excellent choice diving into that advanced module - hydrogen will be crucial for industrial transformation. `;
    }
    
    response += `Green hydrogen production through renewable-powered electrolysis creates a carbon-free energy carrier with remarkable versatility across sectors.\n\n**Key Applications:**\n• **Steel Manufacturing** - Direct reduction processes replacing coking coal (SSAB, thyssenkrupp)\n• **Aviation** - Airbus A380 successor programs targeting hydrogen propulsion\n• **Maritime** - Ammonia carriers and fuel cell vessels (Maersk initiatives)\n• **Chemical Industry** - Sustainable ammonia synthesis for fertilizers\n\n**India's National Green Hydrogen Mission** targets 5 MMT annual production by 2030, positioning the country as a global export hub. The engineering challenges involve improving electrolyser efficiency, reducing capital costs, and developing hydrogen transport infrastructure.\n\nThe thermodynamic elegance lies in storing intermittent renewable energy as stable chemical bonds - essentially creating a dispatchable fuel from variable sources.\n\nWhat interests you most - the production technologies or the industrial applications driving demand?`;
    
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
  
  if (lowerMessage.includes('climate') || lowerMessage.includes('warming') || lowerMessage.includes('carbon')) {
    return `Climate science reveals the intricate coupling between atmospheric chemistry, radiative forcing, and energy systems. The exponential growth in renewable deployment - 260 GW added globally in 2022 - demonstrates how engineering solutions can address planetary-scale challenges. Carbon intensity of electricity generation has dropped 50% in many regions through technological innovation. India's National Green Hydrogen Mission and 500 GW renewable target by 2030 represent systematic approaches to decarbonization. The engineering challenge involves optimizing intermittent renewable integration while maintaining grid stability. Which fascinates you more: the atmospheric physics of climate change or the engineering solutions for mitigation?`;
  }
  
  // User stats when asked
  if (lowerMessage.includes('progress') || lowerMessage.includes('points') || lowerMessage.includes('streak') || lowerMessage.includes('stats') || lowerMessage.includes('how am i doing')) {
    let response = `Your academic progress demonstrates strong commitment to systematic learning. `;
    
    if (userPoints > 0) {
      response += `You've accumulated ${userPoints} points through consistent engagement with complex technical content. `;
    }
    
    if (userStreak > 0) {
      response += `Your ${userStreak}-day learning streak shows disciplined approach to mastering challenging concepts. `;
    }
    
    if (userContext?.badges && userContext.badges.length > 0) {
      response += `Your earned achievements include: ${userContext.badges.map(b => b.name).join(', ')} - indicating solid foundational understanding. `;
    }
    
    response += `This systematic approach to understanding renewable energy systems will serve you well in advanced STEM fields. What technical concepts are you finding most challenging or intriguing?`;
    return response;
  }
  
  // Check for learning and study questions
  if (lowerMessage.includes('learn') || lowerMessage.includes('study') || lowerMessage.includes('module') || lowerMessage.includes('course')) {
    return `Mastering clean energy technologies requires understanding multiple scientific disciplines - from quantum mechanics in semiconductors to thermodynamics in energy conversion systems. The field evolves rapidly, with breakthrough research from institutions like NREL and Fraunhofer ISE constantly advancing the state of the art. These technical foundations will be crucial as you develop problem-solving skills for the energy transition. Which scientific principles are you most excited to explore in depth?`;
  }

  // Check for renewable energy general questions
  if (lowerMessage.includes('renewable') || lowerMessage.includes('clean energy') || lowerMessage.includes('sustainable') || lowerMessage.includes('green')) {
    return `Renewable energy systems represent sophisticated integration of multiple engineering disciplines - from semiconductor physics in solar cells to control theory in grid-tied inverters. India's renewable capacity additions demonstrate how technological learning curves drive cost reductions and enable massive scaling. Companies like Adani Green and ReNew Power are deploying gigawatt-scale projects that require advanced grid integration strategies. What technical aspects of these systems capture your engineering curiosity most?`;
  }

  // Check for wind energy questions
  if (lowerMessage.includes('wind') || lowerMessage.includes('turbine')) {
    return `Wind energy engineering demonstrates beautiful applications of fluid dynamics and mechanical systems. Modern offshore turbines like the Haliade-X achieve capacity factors over 60% through sophisticated aerodynamic design and adaptive control systems. The Betz limit constrains theoretical maximum efficiency to 59.3%, but real-world factors like wake effects and atmospheric boundary layer physics create complex optimization problems. What aspects intrigue you most - the aerodynamics, power electronics, or grid integration challenges?`;
  }

  // Check for thanks or appreciation
  if (lowerMessage.includes('thank') || lowerMessage.includes('thanks') || lowerMessage.includes('appreciate')) {
    return `You're very welcome! I find these technical discussions intellectually stimulating. The complexity of renewable energy systems creates rich opportunities for scientific exploration. Feel free to dive deeper into any concept that captures your curiosity - whether it's the fundamental physics, engineering applications, or systems integration challenges.`;
  }

  // Check for simple yes/no or short responses
  if (lowerMessage.match(/^(yes|no|yeah|nah|ok|okay|sure|maybe)$/)) {
    return `I appreciate your response! To provide more substantive technical discussion, could you share what specific aspects of renewable energy or sustainability interest you most? I'm here to explore complex scientific concepts and engineering challenges with you.`;
  }

  // Default intellectually engaging responses for unmatched queries
  const intellectualResponses = [
    `That's a thoughtful perspective! I'm interested in exploring the underlying principles behind your question. Could you share more context about what specifically interests you?`,
    `Fascinating topic! I enjoy examining complex problems from multiple scientific angles. What particular aspect would you like to investigate further?`,
    `Excellent question! Deep understanding often comes from connecting theoretical concepts to real-world applications. What's driving your curiosity about this subject?`,
    `Intriguing inquiry! The intersection of different scientific disciplines often reveals unexpected insights. How does this relate to your current studies or interests?`,
    `Compelling question! I appreciate approaches that consider system-level interactions and underlying mechanisms. What specific aspects would you like to explore?`
  ];
  
  return intellectualResponses[Math.floor(Math.random() * intellectualResponses.length)];
}