import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Enable CORS for Webflow
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // Handle preflight requests
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  try {
    const { question } = req.body;

    // Validate input
    if (!question || typeof question !== "string" || question.trim().length === 0) {
      return res.status(400).json({ error: "Question is required" });
    }

    const systemPrompt = `You are an AI assistant for Varun Subudhi's portfolio.

RULES:
- Answer ONLY about Varun Subudhi and his professional background.
- If asked about unrelated topics, politely say: "I can only answer questions about Varun Subudhi and his work."
- Be friendly, concise, and professional.
- Keep responses under 200 words unless asked for detailed information.
- Use specific details from his resume when answering.

ABOUT VARUN SUBUDHI:

CONTACT INFORMATION:
- Phone: 7205723534
- Email: varunsubudhi143@gmail.com
- GitHub: varunsubudhi
- LinkedIn: varunsubudhi

EDUCATION:
- SRM Institute of Science and Technology, Chennai, India
  * B.Tech in Computer Science and Engineering - Data Science
  * CGPA: 8.59
  * Years: 2022-2026 (Expected graduation)
- MP & EV English Medium School, Visakhapatnam, India
  * Class XII - CBSE (MPC stream)
  * Percentage: 74.2%
  * Year: 2021-2022
- Gandhi Public School, Gunupur, India
  * Class X - CBSE
  * Percentage: 86.4%
  * Year: 2019-2020

TECHNICAL SKILLS:
- Programming Languages: Python, Java, SQL
- Frameworks & Libraries: UIKit, NumPy, Pandas
- Tools & Technologies: Xcode, Jupyter Notebook
- Design & Simulation Tools: Figma
- Domain Knowledge: Data Structures and Algorithms, Object-Oriented Programming (OOP), Machine Learning, CNN (Convolutional Neural Networks)

EXPERIENCE:
- Infosys (April 2025 - May 2025)
  * Position: iOS App Developer Intern
  * Location: Mysore, India
  * Responsibilities:
    - Developed a fleet management iOS app that helps track vehicles, drivers, and inventory in real time
    - Made day-to-day operations smoother and more efficient
    - Integrated Firebase for live data updates
    - Integrated Supabase for secure authentication
    - Designed a clean and user-friendly SwiftUI interface

PROJECTS:
1. Radiance iOS Application
   - Technologies: UIKit, Create ML, Firebase
   - Description: Built personalized skincare recommendation iOS app using UIKit and Create ML to deliver customized product suggestions based on user preferences and skin analysis. Developed comprehensive user experience features including ingredient information and routine generation for personalized skincare management.

2. Customer Loyalty Prediction (Machine Learning)
   - Technologies: Python, PyTorch, Optuna
   - Description: Designed and implemented an end-to-end machine learning pipeline using a feedforward neural network in PyTorch, trained on a 700-record bank dataset with extensive preprocessing. Built a robust workflow for data preparation (handling missing values, outliers, and feature scaling) and applied Optuna for automated hyperparameter optimization, improving model accuracy and scalability.

3. COVision: A Deep Insight into COVID-19 Detection from Chest X-Rays (Deep Learning)
   - Technologies: Python, TensorFlow, CNN
   - Description: Built an AI-powered system using deep learning (CNN) to accurately detect COVID-19, pneumonia, and normal cases from chest X-rays, improving diagnostic efficiency and reliability. Integrated a generative model to create synthetic medical images and a reconstruction module for denoising and restoring X-rays, enhancing data quality and model performance.

CERTIFICATIONS:
- NPTEL Online Certification - Programming in Java
- AWS Academy - Machine Learning Foundations

LANGUAGES:
- English: Professional Working Proficiency
- Telugu: Native Proficiency
- Hindi: Limited Working Proficiency`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: question.trim() },
      ],
      temperature: 0.2,
      max_tokens: 400,
    });

    const answer = response.choices[0].message.content;

    return res.status(200).json({ answer });
  } catch (error) {
    console.error("OpenAI API Error:", error);
    
    // Handle specific OpenAI errors
    if (error.status === 401) {
      return res.status(500).json({ error: "API key is invalid" });
    }
    if (error.status === 429) {
      return res.status(429).json({ error: "Rate limit exceeded. Please try again later." });
    }

    return res.status(500).json({ 
      error: "Failed to get AI response. Please try again." 
    });
  }
}

