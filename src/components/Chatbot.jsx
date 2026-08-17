import { useState, useEffect, useRef } from 'react';
import './Chatbot.css';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState([
    { 
      sender: 'bot', 
      text: "Welcome to KS Bakers! 🍰 I'm KS Bakers Assistant, your personal guide. How can I help you today?",
      showSuggestions: true
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Scroll chat window to bottom on new messages and when typing status changes
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      if (inputRef.current) {
        setTimeout(() => inputRef.current.focus(), 150);
      }
    }
  }, [isOpen]);

  const handleToggle = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    if (nextState) {
      setUnreadCount(0);
    }
  };

  const handleScrollToSection = (sectionId, responseText) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      
      // Apply active highlight animation class
      element.classList.add('section-highlight-active');
      setTimeout(() => {
        element.classList.remove('section-highlight-active');
      }, 3000);
    }

    if (responseText) {
      setMessages((prev) => [...prev, { sender: 'bot', text: responseText }]);
    }
  };

  const handleChipClick = (type) => {
    let text = "";
    let reply = "";
    let target = "";

    switch(type) {
      case 'cakes':
        text = "Show Cakes & Products";
        reply = "Sure! Scrolling to our delicious Cakes & Products section. Select any category to view more details!";
        target = "products";
        break;
      case 'outlets':
        text = "Find Outlets";
        reply = "Here are our outlet locations in Hyderabad. Check the maps shown on screen!";
        target = "outlets";
        break;
      case 'testimonials':
        text = "Read Testimonials";
        reply = "Here is what our happy customers have to say about our freshly baked goods!";
        target = "testimonials";
        break;
      case 'contact':
        text = "Contact Us";
        reply = "I've highlighted our contact info in the footer! You can email online@ksbakers.com or call +91 90101 11144.";
        target = "contact";
        break;
      case 'faqs':
        text = "Check FAQs";
        reply = "Here are our Frequently Asked Questions regarding ordering, delivery, and payments!";
        target = "faqs";
        break;
      case 'specialties':
        text = "View Specialties";
        reply = "I have scrolled to our Specialties section which lists details on our Hyderabad cake delivery, customizations, and online ordering details!";
        target = "seo-landing";
        break;
      default:
        return;
    }

    // Add user message
    setMessages((prev) => [...prev, { sender: 'user', text }]);
    
    // Add bot reply after delay & scroll
    setTimeout(() => {
      handleScrollToSection(target, reply);
    }, 400);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue.trim();
    // Save current message list including the user's new message to send as history
    const updatedMessages = [...messages, { sender: 'user', text: userText }];
    setMessages(updatedMessages);
    setInputValue('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: userText,
          history: messages // Use current messages for history
        })
      });

      if (!response.ok) {
        throw new Error('API server returned error');
      }

      const data = await response.json();
      const rawReply = data.reply;
      
      // Parse returned string for [NAV:xxx] or [UNKNOWN] tags (support hyphens for target IDs like seo-landing)
      const navRegex = /\[NAV:([\w-]+)\]/i;
      const unknownRegex = /\[UNKNOWN\]/i;
      
      const match = rawReply.match(navRegex);
      const isUnknown = unknownRegex.test(rawReply);
      
      setIsTyping(false);

      if (match) {
        const targetId = match[1];
        // Clean reply text of the [NAV:xxx] tag
        const cleanReply = rawReply.replace(navRegex, '').trim();
        handleScrollToSection(targetId, cleanReply);
      } else {
        const cleanReply = rawReply.replace(unknownRegex, '').trim();
        setMessages((prev) => [...prev, { 
          sender: 'bot', 
          text: cleanReply,
          showSuggestions: isUnknown
        }]);
      }
    } catch (err) {
      console.error('Error fetching chat response:', err);
      // Fallback local rule-based response after a short delay
      setTimeout(() => {
        const lower = userText.toLowerCase();
        let replyText = "";
        let targetId = "";
        let isUnknownResponse = false;

        if (lower.includes('cake') || lower.includes('product') || lower.includes('menu') || lower.includes('biscuit') || lower.includes('bread') || lower.includes('snack') || lower.includes('dessert') || lower.includes('eat') || lower.includes('food')) {
          replyText = "Sure! I have scrolled to our Cakes & Products section so you can browse our menu categories.";
          targetId = "products";
        } else if (lower.includes('outlet') || lower.includes('location') || lower.includes('map') || lower.includes('address') || lower.includes('store') || lower.includes('hyderabad') || lower.includes('branch') || lower.includes('where')) {
          replyText = "Here are our outlet locations in Hyderabad! Take a look at the map on the screen.";
          targetId = "outlets";
        } else if (lower.includes('testimonial') || lower.includes('review') || lower.includes('feedback') || lower.includes('customer') || lower.includes('satisfaction') || lower.includes('happy')) {
          replyText = "Scrolling to our 'Taste of Approval' customer reviews section. Our customers love us!";
          targetId = "testimonials";
        } else if (lower.includes('contact') || lower.includes('phone') || lower.includes('email') || lower.includes('reach') || lower.includes('support') || lower.includes('help') || lower.includes('number') || lower.includes('call')) {
          replyText = "You can reach us at online@ksbakers.com or call +91 90101 11144. I have highlighted our contact details in the footer!";
          targetId = "contact";
        } else if (lower.includes('faq') || lower.includes('question') || lower.includes('ask') || lower.includes('policy') || lower.includes('payment') || lower.includes('price')) {
          replyText = "I have scrolled to our Frequently Asked Questions section to help answer your inquiries!";
          targetId = "faqs";
        } else if (lower.includes('special') || lower.includes('same-day') || lower.includes('delivery') || lower.includes('custom') || lower.includes('birthday') || lower.includes('theme') || lower.includes('online')) {
          replyText = "I've scrolled to our Specialties section which details our delivery service, customized cakes, and online ordering info.";
          targetId = "seo-landing";
        } else if (lower.includes('order') || lower.includes('buy') || lower.includes('shop') || lower.includes('purchase')) {
          replyText = "To place an order, click the 'Shop' button in the navigation bar, or click the WhatsApp green button below to chat and order directly!";
        } else if (lower.includes('hi') || lower.includes('hello') || lower.includes('hey') || lower.includes('hola') || lower.includes('good morning') || lower.includes('good afternoon')) {
          replyText = "Hello! Nice to meet you. Ask me about our cakes, locations, reviews, or contact details, or choose one of the quick options below!";
        } else if (lower.includes('thank') || lower.includes('thanks') || lower.includes('cool') || lower.includes('awesome')) {
          replyText = "You're very welcome! Let me know if you need anything else. Happy eating! 🍰";
        } else {
          replyText = "I'm sorry, I didn't quite catch that. Try asking about 'cakes', 'outlets', 'testimonials', or 'contact'! Or simply click one of the quick option buttons.";
          isUnknownResponse = true;
        }

        setIsTyping(false);
        if (targetId) {
          handleScrollToSection(targetId, replyText);
        } else {
          setMessages((prev) => [...prev, { 
            sender: 'bot', 
            text: replyText,
            showSuggestions: isUnknownResponse
          }]);
        }
      }, 600);
    }
  };

  return (
    <div className="chatbot-wrapper">
      {/* Floating Toggle Button */}
      <button 
        className="chatbot-toggle" 
        onClick={handleToggle}
        aria-label="Toggle chat assistant"
      >
        <div className="chatbot-pulse"></div>
        {unreadCount > 0 && !isOpen && (
          <span className="chatbot-badge">{unreadCount}</span>
        )}
        <span className="chatbot-toggle-icon" style={{ zIndex: 2 }}>
          {isOpen ? '✖' : '💬'}
        </span>
        <span className="chatbot-tooltip">Need Help? Ask KS Bakers Assistant!</span>
      </button>

      {/* Chat Window Panel */}
      <div className={`chatbot-panel ${isOpen ? 'open' : ''}`}>
        {/* Header */}
        <div className="chatbot-header">
          <div className="chatbot-bot-info">
            <div className="chatbot-avatar">🤖</div>
            <div className="chatbot-details">
              <h4>KS Bakers Assistant</h4>
              <div className="chatbot-status">
                <span className="status-dot"></span>
                <span>KS Online Assistance</span>
              </div>
            </div>
          </div>
          <button 
            className="chatbot-close-btn" 
            onClick={() => setIsOpen(false)}
            aria-label="Close chat"
          >
            ×
          </button>
        </div>

        {/* Messages Body */}
        <div className="chatbot-body">
          {messages.map((msg, index) => (
            <div key={index} className="chatbot-message-group">
              <div className={`chatbot-msg-row ${msg.sender}`}>
                <div className="chatbot-msg">{msg.text}</div>
              </div>
              {msg.showSuggestions && index === messages.length - 1 && (
                <div className="chatbot-chips-inline">
                  <span className="chatbot-chips-title">Quick Actions</span>
                  <div className="chatbot-chips">
                    <button 
                      type="button"
                      className="chatbot-chip"
                      onClick={() => handleChipClick('cakes')}
                    >
                      🍰 Cakes & Menu
                    </button>
                    <button 
                      type="button"
                      className="chatbot-chip"
                      onClick={() => handleChipClick('outlets')}
                    >
                      📍 Find Outlets
                    </button>
                    <button 
                      type="button"
                      className="chatbot-chip"
                      onClick={() => handleChipClick('testimonials')}
                    >
                      ⭐ Testimonials
                    </button>
                    <button 
                      type="button"
                      className="chatbot-chip"
                      onClick={() => handleChipClick('contact')}
                    >
                      📞 Contact Details
                    </button>
                    <button 
                      type="button"
                      className="chatbot-chip"
                      onClick={() => handleChipClick('faqs')}
                    >
                      ❓ View FAQs
                    </button>
                    <button 
                      type="button"
                      className="chatbot-chip"
                      onClick={() => handleChipClick('specialties')}
                    >
                      🌟 Specialties
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
          
          {isTyping && (
            <div className="chatbot-msg-row bot">
              <div className="chatbot-msg typing">
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Footer */}
        <form className="chatbot-input-area" onSubmit={handleSend}>
          <input
            ref={inputRef}
            type="text"
            className="chatbot-input"
            placeholder="Type a message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button 
            type="submit" 
            className="chatbot-send-btn"
            aria-label="Send message"
          >
            <span className="chatbot-send-icon">➔</span>
          </button>
        </form>
      </div>
    </div>
  );
}
