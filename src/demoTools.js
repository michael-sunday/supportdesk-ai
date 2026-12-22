const FAQS = [
  {
    topic: "Account access",
    question: "I cannot log in to my account.",
    answer: "Check that your email and password are correct. If you still cannot log in, use the password reset option or contact the support team."
  },
  {
    topic: "Password reset",
    question: "How do I reset my password?",
    answer: "Select Forgot Password on the login page and follow the instructions sent to your registered email address."
  },
  {
    topic: "Payments",
    question: "My payment was deducted but the transaction failed.",
    answer: "Keep your transaction reference and payment receipt. Check your transaction history and contact the support team for investigation. Avoid making repeated payments until the issue is checked."
  },
  {
    topic: "Technical support",
    question: "The website is not loading properly.",
    answer: "Check your internet connection, refresh the page, and try another browser. If the problem continues, report the error message to the support team."
  },
  {
    topic: "Contact support",
    question: "How do I contact customer support?",
    answer: "Please use the contact or support channel provided by the organisation operating the service. This demonstration does not have a real support team's contact details."
  }
];

const DEFINITIONS = [
  {
    name: "search_support_faq",
    description: "Search the demonstration customer support FAQ for relevant answers.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "The customer's question or keywords."
        }
      },
      required: ["query"]
    }
  }
];

export const demoTools = {
  listTools: async () => DEFINITIONS,

  async callTool(name, args) {
    if (name !== "search_support_faq") {
      throw new Error(`Unknown tool: ${name}`);
    }

    const query = String(args.query || "").toLowerCase();

    const matches = FAQS.filter((item) =>
      `${item.topic} ${item.question} ${item.answer}`
        .toLowerCase()
        .split(/\W+/)
        .some((word) => word.length > 2 && query.includes(word))
    );

    return JSON.stringify(matches);
  }
};
