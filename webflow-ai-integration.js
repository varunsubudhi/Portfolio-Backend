/**
 * Webflow AI Chat Integration
 * 
 * Instructions:
 * 1. Add this script to your Webflow site (Settings > Custom Code > Footer Code)
 * 2. Replace 'YOUR_VERCEL_URL' with your actual Vercel deployment URL
 * 3. Make sure your HTML elements have these IDs:
 *    - ai-input: Input field for questions
 *    - ai-submit: Button to submit question
 *    - ai-response: Element to display response
 */

(function() {
  'use strict';

  // ⚠️ REPLACE THIS WITH YOUR VERCEL URL
  const API_URL = 'https://your-project.vercel.app/api/ask';

  // Configuration
  const config = {
    typingSpeed: 30, // milliseconds per character
    errorMessage: "Sorry, I couldn't process that. Please try again!",
    loadingMessage: "Thinking...",
  };

  // DOM Elements
  let inputEl, submitBtn, responseEl;

  // Initialize when DOM is ready
  function init() {
    inputEl = document.getElementById('ai-input');
    submitBtn = document.getElementById('ai-submit');
    responseEl = document.getElementById('ai-response');

    if (!inputEl || !submitBtn || !responseEl) {
      console.error('AI Chat: Required elements not found. Make sure you have elements with IDs: ai-input, ai-submit, ai-response');
      return;
    }

    // Event listeners
    submitBtn.addEventListener('click', handleSubmit);
    inputEl.addEventListener('keypress', function(e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmit();
      }
    });

    // Add fallback buttons if they exist
    setupFallbackButtons();
  }

  // Handle form submission
  async function handleSubmit() {
    const question = inputEl.value.trim();

    if (!question) {
      showError('Please enter a question!');
      return;
    }

    // Disable input and button
    setLoadingState(true);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.error) {
        showError(data.error);
      } else {
        typeResponse(data.answer);
      }
    } catch (error) {
      console.error('AI Chat Error:', error);
      showError(config.errorMessage);
    } finally {
      setLoadingState(false);
    }
  }

  // Type response character by character (typing animation)
  function typeResponse(text) {
    responseEl.innerText = '';
    responseEl.style.opacity = '1';

    let index = 0;
    const typingInterval = setInterval(() => {
      if (index < text.length) {
        responseEl.innerText += text[index];
        index++;
      } else {
        clearInterval(typingInterval);
      }
    }, config.typingSpeed);
  }

  // Show error message
  function showError(message) {
    responseEl.innerText = message;
    responseEl.style.opacity = '0.8';
    responseEl.style.color = '#ff4444';
    
    // Reset color after 3 seconds
    setTimeout(() => {
      responseEl.style.color = '';
    }, 3000);
  }

  // Set loading state
  function setLoadingState(isLoading) {
    submitBtn.disabled = isLoading;
    inputEl.disabled = isLoading;
    
    if (isLoading) {
      responseEl.innerText = config.loadingMessage;
      responseEl.style.opacity = '0.6';
      submitBtn.style.opacity = '0.6';
    } else {
      submitBtn.style.opacity = '1';
      inputEl.value = ''; // Clear input after submission
    }
  }

  // Setup fallback buttons (optional)
  function setupFallbackButtons() {
    const fallbackButtons = {
      'ai-btn-me': 'Tell me about Varun',
      'ai-btn-projects': 'What projects has Varun worked on?',
      'ai-btn-skills': 'What are Varun\'s skills?',
    };

    Object.keys(fallbackButtons).forEach(btnId => {
      const btn = document.getElementById(btnId);
      if (btn) {
        btn.addEventListener('click', function() {
          inputEl.value = fallbackButtons[btnId];
          handleSubmit();
        });
      }
    });
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

