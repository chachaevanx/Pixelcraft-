"use strict";

/* =========================================
   PIXELCRAFT VIRTUAL ASSISTANT
   Free rule-based chatbot
========================================= */

document.addEventListener("DOMContentLoaded", function () {

  const launcher = document.getElementById("chatLauncher");
  const panel = document.getElementById("chatPanel");
  const closeButton = document.getElementById("chatClose");
  const messages = document.getElementById("chatMessages");
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");

  const quickReplies = document.querySelectorAll("[data-question]");

  const WHATSAPP_NUMBER = "254799446312";

  if (!launcher || !panel || !messages || !form || !input) {
    console.warn("PixelCraft chatbot: Required HTML elements were not found.");
    return;
  }

  /* =====================================
     1. OPEN AND CLOSE CHATBOT
  ===================================== */

  function openChat() {
    panel.classList.add("active");
    launcher.setAttribute("aria-expanded", "true");
    input.focus();
  }

  function closeChat() {
    panel.classList.remove("active");
    launcher.setAttribute("aria-expanded", "false");
  }

  launcher.addEventListener("click", function () {

    if (panel.classList.contains("active")) {
      closeChat();
    } else {
      openChat();
    }

  });

  if (closeButton) {
    closeButton.addEventListener("click", closeChat);
  }

  /* =====================================
     2. WHATSAPP CONTACT
  ===================================== */

  function openWhatsApp(message) {

    const encodedMessage = encodeURIComponent(message);

    const url =
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodedMessage;

    window.open(url, "_blank", "noopener,noreferrer");

  }

  /* =====================================
     3. ADD MESSAGE TO CHAT
  ===================================== */

  function addMessage(text, sender) {

    const message = document.createElement("div");

    message.className =
      sender === "user" ? "user-message" : "bot-message";

    message.textContent = text;

    messages.appendChild(message);

    messages.scrollTop = messages.scrollHeight;

    return message;

  }

  /* =====================================
     4. ADD SAFE ACTION LINKS
  ===================================== */

  function addActionLinks(actions) {

    const container = document.createElement("div");

    container.className = "bot-message";

    actions.forEach(function (action) {

      const link = document.createElement("a");

      link.href = action.url;
      link.textContent = action.label;

      if (action.external) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }

      link.style.display = "inline-block";
      link.style.margin = "5px 5px 5px 0";
      link.style.padding = "7px 10px";
      link.style.borderRadius = "8px";
      link.style.background = "#1769df";
      link.style.color = "#ffffff";
      link.style.textDecoration = "none";
      link.style.fontSize = "11px";

      container.appendChild(link);

    });

    messages.appendChild(container);

    messages.scrollTop = messages.scrollHeight;

  }

  /* =====================================
     5. WEBSITE NAVIGATION ACTIONS
  ===================================== */

  const pages = {
    services: {
      label: "Explore Our Services",
      url: "services.html"
    },

    pricing: {
      label: "View Our Prices",
      url: "pricing.html"
    },

    portfolio: {
      label: "View Portfolio",
      url: "portfolio.html"
    },

    contact: {
      label: "Contact PixelCraft",
      url: "contact.html"
    },

    quote: {
      label: "Request a Quote",
      url: "quote.html"
    },

    about: {
      label: "About PixelCraft",
      url: "about.html"
    }
  };

  /* =====================================
     6. BOT RESPONSE ENGINE
  ===================================== */

  function getBotResponse(question) {

    const text = question.toLowerCase().trim();

    /* GREETINGS */

    if (
      /\b(hello|hi|hey|good morning|good afternoon|good evening|habari)\b/.test(text)
    ) {
      return {
        message:
          "Hello! Welcome to PixelCraft. We help businesses build a strong digital presence through websites, business systems, branding and other digital solutions. How can I help you today?",
        actions: [
          pages.services,
          pages.pricing,
          pages.quote
        ]
      };
    }

    /* ABOUT PIXELCRAFT */

    if (
      text.includes("who are you") ||
      text.includes("about pixelcraft") ||
      text.includes("what is pixelcraft")
    ) {
      return {
        message:
          "PixelCraft is a digital technology company focused on helping businesses grow through websites, digital systems, e-commerce, branding and technology solutions.",
        actions: [
          pages.about,
          pages.services
        ]
      };
    }

    /* WEBSITE SERVICES */

    if (
      text.includes("website") ||
      text.includes("web design") ||
      text.includes("web development")
    ) {
      return {
        message:
          "We build websites for businesses, professionals and organisations. Our options include one-page websites, multi-page business websites, advanced websites and online shops.",
        actions: [
          pages.services,
          pages.pricing,
          pages.portfolio
        ]
      };
    }

    /* E-COMMERCE */

    if (
      text.includes("ecommerce") ||
      text.includes("e-commerce") ||
      text.includes("online shop") ||
      text.includes("sell online") ||
      text.includes("online store")
    ) {
      return {
        message:
          "We develop e-commerce websites that help businesses display products, receive orders and manage online sales. Payment and other integrations depend on the project requirements.",
        actions: [
          pages.services,
          pages.quote
        ]
      };
    }

    /* BUSINESS SYSTEMS */

    if (
      text.includes("business system") ||
      text.includes("inventory") ||
      text.includes("management system") ||
      text.includes("pos system") ||
      text.includes("point of sale") ||
      text.includes("crm") ||
      text.includes("booking system")
    ) {
      return {
        message:
          "We can develop custom business systems such as inventory management, booking platforms, customer management systems, POS solutions and business dashboards. Custom projects are assessed according to your requirements.",
        actions: [
          pages.services,
          pages.quote
        ]
      };
    }

    /* AI AND AUTOMATION */

    if (
      text.includes("artificial intelligence") ||
      text.includes(" ai ") ||
      text.startsWith("ai") ||
      text.includes("chatbot") ||
      text.includes("automation") ||
      text.includes("whatsapp automation")
    ) {
      return {
        message:
          "We offer digital automation and chatbot solutions, including website assistants and selected business workflows. The available features and integrations depend on the project.",
        actions: [
          pages.services,
          pages.quote
        ]
      };
    }

    /* BRANDING AND GRAPHICS */

    if (
      text.includes("logo") ||
      text.includes("branding") ||
      text.includes("graphic") ||
      text.includes("poster") ||
      text.includes("company profile")
    ) {
      return {
        message:
          "We provide branding and creative services, including logo design, graphic design, business profiles and digital marketing materials.",
        actions: [
          pages.services,
          pages.quote
        ]
      };
    }

    /* DIGITAL MARKETING */

    if (
      text.includes("marketing") ||
      text.includes("seo") ||
      text.includes("google business") ||
      text.includes("social media")
    ) {
      return {
        message:
          "We can help businesses improve their online visibility through SEO, digital marketing support and Google Business Profile assistance.",
        actions: [
          pages.services,
          pages.quote
        ]
      };
    }

    /* PRICING */

    if (
      text.includes("price") ||
      text.includes("cost") ||
      text.includes("how much") ||
      text.includes("charges") ||
      text.includes("pricing") ||
      text.includes("packages")
    ) {
      return {
        message:
          "Our website starting prices are: Starter Website KSh 3,000; Basic Website KSh 5,000; Professional Website KSh 10,000; Advanced Website KSh 20,000; and E-commerce Website KSh 25,000+. Final prices depend on the project scope.",
        actions: [
          pages.pricing,
          pages.quote
        ]
      };
    }

    /* MAINTENANCE */

    if (
      text.includes("maintenance") ||
      text.includes("monthly support") ||
      text.includes("website support")
    ) {
      return {
        message:
          "Our website maintenance plans start at KSh 500 per month for Basic, KSh 1,000 for Standard and KSh 2,000 for Premium. The exact coverage depends on the selected plan.",
        actions: [
          pages.pricing,
          pages.contact
        ]
      };
    }

    /* PORTFOLIO */

    if (
      text.includes("portfolio") ||
      text.includes("previous work") ||
      text.includes("examples") ||
      text.includes("projects")
    ) {
      return {
        message:
          "You can explore our portfolio to see website designs and project concepts. Demonstration concepts are clearly identified as examples.",
        actions: [
          pages.portfolio
        ]
      };
    }

    /* QUOTATION */

    if (
      text.includes("quote") ||
      text.includes("quotation") ||
      text.includes("hire you") ||
      text.includes("get started") ||
      text.includes("start a project")
    ) {
      return {
        message:
          "To get started, tell us what you want built, what your business does and the features you need. You can submit a quotation request or contact us directly on WhatsApp.",
        actions: [
          pages.quote,
          {
            label: "Chat on WhatsApp",
            url: "https://wa.me/" + WHATSAPP_NUMBER,
            external: true
          }
        ]
      };
    }

    /* CONTACT */

    if (
      text.includes("contact") ||
      text.includes("phone") ||
      text.includes("whatsapp") ||
      text.includes("reach you") ||
      text.includes("talk to someone")
    ) {
      return {
        message:
          "You can contact PixelCraft on WhatsApp using 0799446312. Our team can discuss your requirements and guide you on the next steps.",
        actions: [
          {
            label: "Message PixelCraft",
            url: "https://wa.me/" + WHATSAPP_NUMBER,
            external: true
          },
          pages.contact
        ]
      };
    }

    /* LOCATION */

    if (
      text.includes("where are you") ||
      text.includes("location") ||
      text.includes("address")
    ) {
      return {
        message:
          "PixelCraft serves businesses across Kenya. Contact us on WhatsApp to discuss your project and how we can work with you.",
        actions: [
          {
            label: "Contact on WhatsApp",
            url: "https://wa.me/" + WHATSAPP_NUMBER,
            external: true
          }
        ]
      };
    }

    /* THANK YOU */

    if (
      text.includes("thank you") ||
      text.includes("thanks") ||
      text.includes("asante")
    ) {
      return {
        message:
          "You're welcome! If you need a website, business system or another digital solution, PixelCraft is ready to discuss your project.",
        actions: [
          pages.services,
          pages.quote
        ]
      };
    }

    /* DEFAULT RESPONSE */

    return {
      message:
        "I may not have understood that question. I can help you explore our services, prices, portfolio or quotation process. For a detailed answer, you can also speak directly with our team on WhatsApp.",
      actions: [
        pages.services,
        pages.pricing,
        pages.quote,
        {
          label: "Talk to Our Team",
          url: "https://wa.me/" + WHATSAPP_NUMBER,
          external: true
        }
      ]
    };

  }

  /* =====================================
     7. PROCESS USER MESSAGE
  ===================================== */

  function sendMessage(question) {

    const cleanQuestion = question.trim();

    if (!cleanQuestion) return;

    addMessage(cleanQuestion, "user");

    input.value = "";

    const response = getBotResponse(cleanQuestion);

    window.setTimeout(function () {

      addMessage(response.message, "bot");

      if (response.actions && response.actions.length) {
        addActionLinks(response.actions);
      }

    }, 450);

  }

  /* =====================================
     8. CHAT FORM SUBMISSION
  ===================================== */

  form.addEventListener("submit", function (event) {

    event.preventDefault();

    sendMessage(input.value);

  });

  /* =====================================
     9. QUICK REPLY BUTTONS
  ===================================== */

  quickReplies.forEach(function (button) {

    button.addEventListener("click", function () {

      const question = button.getAttribute("data-question");

      if (question) {
        sendMessage(question);
      }

    });

  });

  /* =====================================
     10. WELCOME MESSAGE
  ===================================== */

  if (messages.children.length === 0) {

    addMessage(
      "Hello! Welcome to PixelCraft. I'm your virtual assistant. I can help you explore our services, prices and project options. What would you like to know?",
      "bot"
    );

    addActionLinks([
      pages.services,
      pages.pricing,
      pages.quote
    ]);

  }

});
      
