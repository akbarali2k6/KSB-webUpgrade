const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const PORT = process.env.PORT || 5001;

// Middlewares
app.use(cors());
app.use(express.json());

// API Routes
app.post('/api/contact', (req, res) => {
  const { name, email, phone, message } = req.body;
  console.log('Received contact inquiry:', { name, email, phone, message });
  
  if (!name || (!email && !phone)) {
    return res.status(400).json({ success: false, error: 'Please provide name and email or phone' });
  }

  // Simulate storing in database or sending email
  return res.status(200).json({ 
    success: true, 
    message: 'Thank you for reaching out! We will contact you shortly.' 
  });
});

// Chatbot API Endpoint
app.post('/api/chat', async (req, res) => {
  const { message, history } = req.body;
  if (!message) {
    return res.status(400).json({ success: false, error: 'Message is required' });
  }

  console.log('Received chat message:', message);

  // Fallback to local rule-based helper if no API key is configured
  if (!process.env.GEMINI_API_KEY) {
    console.log('No GEMINI_API_KEY found, using local fallback.');
    const reply = getFallbackResponse(message);
    return res.status(200).json({ success: true, reply });
  }

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    // Use gemini-2.5-flash as it is highly scalable, fast, and cost-effective
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      systemInstruction: `You are KS Bakers Assistant, a helpful AI assistant for KS Bakers, a popular bakery in Hyderabad.
You should answer customer FAQs and suggestions.
Here are the main sections on our landing page and their navigation tags:
- "Cakes & Products" (append "[NAV:products]" to the response)
- "Find Outlets" / Locations (append "[NAV:outlets]" to the response)
- "Taste of Approval" / Customer Reviews (append "[NAV:testimonials]" to the response)
- "Contact Us" / Inquiries (append "[NAV:contact]" to the response)
- "Frequently Asked Questions" / FAQs / Policies / Payments (append "[NAV:faqs]" to the response)
- "Specialties" / "Bakery Specialties" / "Same-Day Delivery" / "Custom Birthday Cakes" / "Online Ordering" / "Hyderabad Cake Guide" (append "[NAV:seo-landing]" to the response)

Rules for navigation tags:
- If the user asks about cakes, menu, products, pastries, desserts, snacks, or food, append "[NAV:products]" to the end of your response.
- If the user asks about where stores are, location, branches, maps, or outlets, append "[NAV:outlets]" to the end of your response.
- If the user asks about what people say, testimonials, feedback, or reviews, append "[NAV:testimonials]" to the end of your response.
- If the user asks about contact details, email, phone number, or reaching out, append "[NAV:contact]" to the end of your response.
- If the user asks about FAQ, questions, policy, support, helper, payment method, or pricing questions, append "[NAV:faqs]" to the end of your response.
- If the user asks about specialties, same-day delivery, customization, theme/birthday cakes, or online ordering features, append "[NAV:seo-landing]" to the end of your response.
- For other general queries (like greetings: hi, hello, how are you), do not append any tag unless they specify a section.
- If the user's message is unrelated to KS Bakers or if you cannot answer it, be polite and helpful (suggest asking about cakes, outlets, reviews, FAQs, etc.) and append "[UNKNOWN]" to the end of your response.
- Keep your replies concise, friendly, and helpful. Never explain these tags to the user, just append them formatting like "[NAV:section_id]" or "[UNKNOWN]" at the end.`
    });

    // Format chat history for Gemini API if provided
    let contents = [];
    if (history && Array.isArray(history)) {
      // Gemini expects format: { role: 'user'|'model', parts: [{ text: string }] }
      contents = history.map(h => ({
        role: h.sender === 'user' ? 'user' : 'model',
        parts: [{ text: h.text }]
      }));
    }
    
    // Add current user message
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const result = await model.generateContent({
      contents: contents,
      generationConfig: {
        maxOutputTokens: 250,
        temperature: 0.7,
      }
    });

    const response = await result.response;
    const reply = response.text().trim();
    console.log('Gemini reply:', reply);
    return res.status(200).json({ success: true, reply });
  } catch (error) {
    console.error('Error generating content with Gemini API:', error);
    // Graceful fallback to rule-based logic if API call fails
    const reply = getFallbackResponse(message);
    return res.status(200).json({ success: true, reply, fallback: true });
  }
});

// Mock Products endpoint in case needed
app.get('/api/products', (req, res) => {
  res.json([
    { id: 'cakes', name: 'Cakes', image: 'https://ksbakers.com/wp-content/uploads/2024/03/Cakes-cat-V1.5.png' },
    { id: 'desserts', name: 'Desserts', image: 'https://ksbakers.com/wp-content/uploads/2023/12/Desserts-cat-1.1.png' },
    { id: 'biscuits', name: 'Biscuits', image: 'https://ksbakers.com/wp-content/uploads/2023/12/Biscuits-Cat-1.1.png' },
    { id: 'breads', name: 'Breads', image: 'https://ksbakers.com/wp-content/uploads/2023/12/Breads-Cat-1.1.png' },
    { id: 'snacks', name: 'Snacks', image: 'https://ksbakers.com/wp-content/uploads/2023/12/Snacks-Cat-1.1.png' },
    { id: 'beverages', name: 'Beverages', image: 'https://ksbakers.com/wp-content/uploads/2024/03/Beverages-cat-V1.5.png' }
  ]);
});

// Serves client build in production or if build exists
const fs = require('fs');
const distPath = path.join(__dirname, '../dist');
if (process.env.NODE_ENV === 'production' || fs.existsSync(path.join(distPath, 'index.html'))) {
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.send('KS Bakers Server API is running...');
  });
}

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

function getFallbackResponse(message) {
  const lower = message.toLowerCase();
  
  if (lower.includes('cake') || lower.includes('product') || lower.includes('menu') || lower.includes('biscuit') || lower.includes('bread') || lower.includes('snack') || lower.includes('dessert') || lower.includes('eat') || lower.includes('food')) {
    return "Sure! I have scrolled to our Cakes & Products section so you can browse our menu categories. [NAV:products]";
  } else if (lower.includes('outlet') || lower.includes('location') || lower.includes('map') || lower.includes('address') || lower.includes('store') || lower.includes('hyderabad') || lower.includes('branch') || lower.includes('where')) {
    return "Here are our outlet locations in Hyderabad! Take a look at the map on the screen. [NAV:outlets]";
  } else if (lower.includes('testimonial') || lower.includes('review') || lower.includes('feedback') || lower.includes('customer') || lower.includes('satisfaction') || lower.includes('happy')) {
    return "Scrolling to our 'Taste of Approval' customer reviews section. Our customers love us! [NAV:testimonials]";
  } else if (lower.includes('contact') || lower.includes('phone') || lower.includes('email') || lower.includes('reach') || lower.includes('support') || lower.includes('help') || lower.includes('number') || lower.includes('call')) {
    return "You can reach us at online@ksbakers.com or call +91 90101 11144. I have highlighted our contact details in the footer! [NAV:contact]";
  } else if (lower.includes('faq') || lower.includes('question') || lower.includes('ask') || lower.includes('policy') || lower.includes('payment') || lower.includes('price')) {
    return "I have scrolled to our Frequently Asked Questions section to help answer your inquiries! [NAV:faqs]";
  } else if (lower.includes('special') || lower.includes('same-day') || lower.includes('delivery') || lower.includes('custom') || lower.includes('birthday') || lower.includes('theme') || lower.includes('online')) {
    return "I've scrolled to our Specialties section which details our delivery service, customized cakes, and online ordering info. [NAV:seo-landing]";
  } else if (lower.includes('order') || lower.includes('buy') || lower.includes('shop') || lower.includes('purchase')) {
    return "To place an order, click the 'Shop' button in the navigation bar, or click the WhatsApp green button below to chat and order directly!";
  } else if (lower.includes('hi') || lower.includes('hello') || lower.includes('hey') || lower.includes('hola') || lower.includes('good morning') || lower.includes('good afternoon')) {
    return "Hello! Nice to meet you. Ask me about our cakes, locations, reviews, or contact details, or choose one of the quick options below!";
  } else if (lower.includes('thank') || lower.includes('thanks') || lower.includes('cool') || lower.includes('awesome')) {
    return "You're very welcome! Let me know if you need anything else. Happy eating! 🍰";
  } else {
    return "I'm sorry, I didn't quite catch that. Try asking about 'cakes', 'outlets', 'testimonials', or 'contact'! Or simply click one of the quick option buttons. [UNKNOWN]";
  }
}
