import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Chatbot.css";

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Hi! 👋 I'm CampusCart Assistant. How can I help you today?",
    },
  ]);

  const [input, setInput] = useState("");

  const getBotResponse = (question) => {
    const text = question.toLowerCase().trim();

    if (
      text.includes("hello") ||
      text.includes("hi") ||
      text.includes("hey")
    ) {
      return "Hello! 👋 Welcome to CampusCart. I can help you with products, cart, wishlist, orders, checkout and your profile.";
    }

    if (
      text.includes("what is campuscart") ||
      text.includes("about campuscart")
    ) {
      return "CampusCart is an online shopping platform designed especially for college students. You can browse products, add them to your cart, save wishlist items and place orders.";
    }

    if (
      text.includes("product") ||
      text.includes("products")
    ) {
      return "You can browse college-related products such as backpacks, notebooks, water bottles, electronics, stationery, study lamps and more.";
    }

    if (
      text.includes("backpack") ||
      text.includes("bag")
    ) {
      return "Yes! 🎒 CampusCart has a College Backpack. You can find it on the Products page.";
    }

    if (
      text.includes("laptop stand")
    ) {
      return "Yes! 💻 We have a Laptop Stand under Electronics. Go to Products to view its details.";
    }

    if (
      text.includes("wishlist")
    ) {
      return "❤️ You can save your favorite products in Wishlist. Open the Wishlist page from the navigation bar to view them.";
    }

    if (
      text.includes("cart") &&
      !text.includes("checkout")
    ) {
      return "🛒 Your Cart contains the products you've selected. You can increase or decrease quantities, remove products and view your total.";
    }

    if (
      text.includes("checkout") ||
      text.includes("buy") ||
      text.includes("purchase")
    ) {
      return "💳 To checkout, add products to your cart and select Checkout. You need to be signed in to complete your purchase.";
    }

    if (
      text.includes("payment") ||
      text.includes("pay")
    ) {
      return "💳 CampusCart currently supports Cash on Delivery, UPI and Credit/Debit Card as payment options.";
    }

    if (
      text.includes("order") ||
      text.includes("track")
    ) {
      return "📦 You can view your orders by opening Profile → My Orders. Your order ID, products, total amount, payment method and order status are displayed there.";
    }

    if (
      text.includes("profile") ||
      text.includes("account")
    ) {
      return "👤 Open Profile from the navigation bar to view your account information, My Orders, Wishlist, Cart and Logout options.";
    }

    if (
      text.includes("sign in") ||
      text.includes("login") ||
      text.includes("log in")
    ) {
      return "🔐 You can sign in using the Sign In page. If you don't have an account, you can create one using Sign Up.";
    }

    if (
      text.includes("sign up") ||
      text.includes("register") ||
      text.includes("create account")
    ) {
      return "📝 New to CampusCart? Open Sign Up and create your account with your details.";
    }

    if (
      text.includes("shipping") ||
      text.includes("delivery")
    ) {
      return "🚚 Shipping charges are calculated during checkout. The exact shipping amount will be shown in your Order Summary.";
    }

    if (
      text.includes("contact") ||
      text.includes("support") ||
      text.includes("help")
    ) {
      return "📧 For support, you can contact CampusCart at support@campuscart.com.";
    }

    if (
      text.includes("thank")
    ) {
      return "You're welcome! 😊 I'm always here to help with CampusCart.";
    }

    return "I'm still learning! 🤖 Try asking me about products, cart, wishlist, checkout, payment, orders, profile, sign in or CampusCart.";
  };

  const sendMessage = () => {
    const question = input.trim();

    if (!question) {
      return;
    }

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: question,
    };

    const botMessage = {
      id: Date.now() + 1,
      sender: "bot",
      text: getBotResponse(question),
    };

    setMessages((currentMessages) => [
      ...currentMessages,
      userMessage,
      botMessage,
    ]);

    setInput("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      sendMessage();
    }
  };

  const quickQuestions = [
    "What is CampusCart?",
    "How can I track my order?",
    "How does checkout work?",
  ];

  const askQuickQuestion = (question) => {
    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: question,
    };

    const botMessage = {
      id: Date.now() + 1,
      sender: "bot",
      text: getBotResponse(question),
    };

    setMessages((currentMessages) => [
      ...currentMessages,
      userMessage,
      botMessage,
    ]);
  };

  return (
    <>
      {/* CHAT WINDOW */}

      {isOpen && (
        <div className="chatbot-window">

          {/* HEADER */}

          <div className="chatbot-header">
            <div className="chatbot-title">
              <div className="chatbot-avatar">
                🤖
              </div>

              <div>
                <strong>
                  CampusCart Assistant
                </strong>

                <span>
                  ● Online
                </span>
              </div>
            </div>

            <button
              className="chatbot-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              ×
            </button>
          </div>

          {/* MESSAGES */}

          <div className="chatbot-messages">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`chat-message ${
                  message.sender === "user"
                    ? "user-message"
                    : "bot-message"
                }`}
              >
                {message.text}
              </div>
            ))}
          </div>

          {/* QUICK QUESTIONS */}

          {messages.length === 1 && (
            <div className="quick-questions">
              <span>Quick questions:</span>

              {quickQuestions.map((question) => (
                <button
                  key={question}
                  onClick={() =>
                    askQuickQuestion(question)
                  }
                >
                  {question}
                </button>
              ))}
            </div>
          )}

          {/* INPUT */}

          <div className="chatbot-input-area">
            <input
              type="text"
              placeholder="Ask CampusCart..."
              value={input}
              onChange={(event) =>
                setInput(event.target.value)
              }
              onKeyDown={handleKeyDown}
            />

            <button
              onClick={sendMessage}
              aria-label="Send message"
            >
              ➤
            </button>
          </div>
        </div>
      )}

      {/* FLOATING BUTTON */}

      <button
        className="chatbot-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open CampusCart Assistant"
      >
        {isOpen ? "×" : "🤖"}
      </button>
    </>
  );
}

export default Chatbot;