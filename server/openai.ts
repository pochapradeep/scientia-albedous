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
  const lowerMessage = message.toLowerCase().trim();
  const userName = userContext?.user?.name || "there";
  const userPoints = userContext?.dashboard?.user?.points || 0;
  const userStreak = userContext?.dashboard?.user?.streak || 0;
  
  // Debug logging removed for production
  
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
    let response = `Solar photovoltaics showcase remarkable quantum physics in action through the photovoltaic effect. `;
    
    if (userContext?.progress?.some(p => p.moduleId === 7)) {
      response += `Your engagement with Solar Power Basics demonstrates excellent foundation-building in renewable energy systems. `;
    }
    
    response += `Modern silicon heterojunction cells exceed 26% efficiency, while perovskite tandem architectures in laboratory settings approach 32% conversion rates. The engineering optimization involves sophisticated light management, carrier transport dynamics, and thermal considerations.\n\n**Technological Fundamentals:**\n• **Photon absorption** - Bandgap engineering in semiconductor materials\n• **Charge separation** - Built-in electric fields drive carrier collection\n• **Current extraction** - Metallization and anti-reflection coating optimization\n\n**Grid-Scale Deployment:** India's 70+ GW installed capacity demonstrates how technological learning curves enable massive cost reductions. Bifacial modules and tracking systems now achieve capacity factors exceeding 25% in optimal locations.\n\nThe integration with energy storage and hydrogen production creates fascinating systems engineering challenges. What interests you most - the fundamental semiconductor physics or the grid integration complexities?`;
    
    return response;
  }
  
  if (lowerMessage.includes('wind') || lowerMessage.includes('turbine')) {
    let response = `Wind energy engineering demonstrates sophisticated applications of fluid dynamics and mechanical systems optimization. `;
    
    if (userContext?.progress?.some(p => p.moduleId === 8)) {
      response += `Your study of Wind Power Systems provides excellent grounding in aerodynamic principles and power conversion technologies. `;
    }
    
    response += `Modern offshore turbines like the Haliade-X achieve capacity factors exceeding 60% through advanced blade design and adaptive control algorithms. The Betz limit theoretically constrains wind energy extraction to 59.3%, but real-world performance involves complex atmospheric boundary layer physics.\n\n**Engineering Systems:**\n• **Aerodynamic optimization** - Computational fluid dynamics modeling for blade geometry\n• **Power electronics** - Variable frequency drives and grid synchronization\n• **Structural dynamics** - Tower resonance mitigation and fatigue analysis\n\n**Grid Integration Challenges:** Wind variability requires sophisticated forecasting algorithms and energy storage coordination. India's wind resources in Gujarat and Tamil Nadu demonstrate excellent complementarity with solar generation patterns.\n\nThe coupling of wind farms with electrolysis systems creates fascinating load-following optimization problems. What aspects intrigue you most - the fluid dynamics, control systems, or grid integration engineering?`;
    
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

  // Default response for unmatched queries - ask for clarification
  return `I'd be happy to discuss that topic with you! To provide the most relevant technical insights, could you help me understand what specific aspect interests you most? For example, are you curious about the underlying science, engineering applications, or real-world implementations? I can dive deep into renewable energy systems, sustainable technology, or related scientific concepts.`;
}