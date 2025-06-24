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

export async function getChatbotResponse(
  message: string, 
  conversationHistory: Message[] = []
): Promise<string> {
  // If no OpenAI API key, provide educational responses about renewable energy
  if (!hasOpenAIKey || !openai) {
    return getEducationalResponse(message);
  }

  try {
    // Build conversation context from history
    const contextMessages = conversationHistory.slice(-8).map(msg => ({
      role: msg.type === 'user' ? 'user' : 'assistant',
      content: msg.content
    }));

    const systemPrompt = `You are Hydro, an AI assistant specialized in green hydrogen technology and sustainable energy solutions. You are part of SCIENTIA, a renewable energy learning ecosystem for high school students.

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
- Be educational and encouraging for high school students
- Use clear, accessible language while maintaining technical accuracy
- Provide specific examples and real-world applications
- Connect topics to India's renewable energy goals and global climate initiatives
- Be enthusiastic about sustainable technology
- When discussing companies, mention leaders like Siemens, thyssenkrupp Nucera, Toyota, Hyundai, Airbus, etc.
- Include relevant statistics and current developments when helpful
- Encourage further learning and exploration

Always stay focused on renewable energy, sustainability, and green technology topics. If asked about unrelated topics, politely redirect to your areas of expertise.`;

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
    return getEducationalResponse(message);
  }
}

function getEducationalResponse(message: string): string {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('electrolyser') || lowerMessage.includes('electrolysis')) {
    return "Electrolysers are devices that use electricity to split water molecules (H2O) into hydrogen and oxygen gases. There are three main types:\n\n1. **PEM Electrolysers** - Use a proton exchange membrane, operate at lower temperatures (50-80°C), and are ideal for renewable energy integration due to their fast response times.\n\n2. **Alkaline Electrolysers** - Use liquid alkaline electrolyte (KOH), are mature technology with lower costs, but have slower response times.\n\n3. **Solid Oxide Electrolysers (SOEC)** - Operate at high temperatures (700-1000°C), offer highest efficiency but are still in development.\n\nCompanies like Siemens and thyssenkrupp Nucera are leading PEM electrolyser manufacturing for green hydrogen production.";
  }
  
  if (lowerMessage.includes('hydrogen') || lowerMessage.includes('h2')) {
    return "Green hydrogen is produced using renewable electricity to power electrolysers that split water into hydrogen and oxygen. It's called 'green' because the production process emits no carbon dioxide.\n\n**Key Applications:**\n• **Transportation** - Fuel cell vehicles like Toyota Mirai and Hyundai NEXO\n• **Industry** - Steel production, chemical processes, and refining\n• **Energy Storage** - Long-term storage for renewable energy\n• **Aviation** - Sustainable fuel for aircraft (companies like Airbus are developing hydrogen planes)\n\nIndia aims to become a global green hydrogen hub with the National Green Hydrogen Mission, targeting 5 MMT annual production by 2030.";
  }
  
  if (lowerMessage.includes('solar') || lowerMessage.includes('photovoltaic')) {
    return "Solar photovoltaic (PV) technology converts sunlight directly into electricity using semiconductor materials, typically silicon.\n\n**How it works:**\n1. Photons from sunlight hit solar cells\n2. Electrons are knocked loose, creating electric current\n3. Multiple cells form panels, panels form arrays\n\n**Modern Efficiency:**\n• Standard silicon panels: 15-22% efficiency\n• High-efficiency panels: Up to 26%\n• Research cells: Over 47% efficiency\n\n**India's Solar Success:** India has become one of the world's largest solar markets, with over 70 GW installed capacity. Solar power is now the cheapest form of electricity in many regions, making it ideal for powering green hydrogen production.";
  }
  
  if (lowerMessage.includes('wind') || lowerMessage.includes('turbine')) {
    return "Wind energy harnesses kinetic energy from moving air using wind turbines. Modern offshore wind farms can generate massive amounts of clean electricity.\n\n**Wind Turbine Components:**\n• **Rotor blades** - Capture wind energy (modern blades span 100+ meters)\n• **Nacelle** - Houses gearbox and generator\n• **Tower** - Elevates turbine to stronger winds (150+ meters tall)\n\n**Offshore Advantages:**\n• Stronger, more consistent winds\n• Less visual/noise impact\n• Larger turbine installations possible\n\n**India's Wind Potential:** India has excellent wind resources, especially in Gujarat, Tamil Nadu, and offshore areas. Wind energy complements solar perfectly for consistent renewable hydrogen production.";
  }
  
  if (lowerMessage.includes('climate') || lowerMessage.includes('carbon')) {
    return "Climate change is driven by greenhouse gas emissions, primarily CO2 from fossil fuel combustion. Renewable energy and green hydrogen are critical solutions:\n\n**The Challenge:**\n• Global temperatures rising 1.1°C above pre-industrial levels\n• Need to limit warming to 1.5°C to avoid catastrophic impacts\n• Energy sector accounts for 75% of global emissions\n\n**Renewable Solutions:**\n• **Solar & Wind** - Now cheapest electricity sources\n• **Green Hydrogen** - Decarbonizes heavy industry, shipping, aviation\n• **Energy Storage** - Enables 24/7 renewable power\n\n**India's Leadership:** India is on track to exceed its Paris Agreement commitments, with 175 GW renewable capacity target by 2022 and 500 GW by 2030.";
  }
  
  return "Hello! I'm Hydro, your AI guide to sustainable technology. I can help you learn about:\n\n🔋 **Green Hydrogen Production** - Electrolysers, supply chains, applications\n☀️ **Solar Energy** - Photovoltaic technology, efficiency, installations\n💨 **Wind Power** - Turbine technology, offshore farms, grid integration\n🌍 **Climate Solutions** - Decarbonization strategies, renewable energy\n🏭 **Industrial Applications** - Steel, chemicals, transportation\n\nWhat specific topic interests you? Feel free to ask about electrolyser technology, renewable energy systems, or how these technologies are transforming India's energy landscape!";
}