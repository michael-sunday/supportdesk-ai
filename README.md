# SupportDesk AI

An AI-powered customer support assistant built with React, Vite and TensorPass AI Connect.

SupportDesk AI demonstrates how websites can provide AI-assisted customer support while allowing visitors to connect their own AI accounts through TensorPass AI Connect.

## Project Overview

SupportDesk AI is a prototype customer support assistant designed to help users with common support enquiries, including:

- Account access and password recovery
- Failed payments and transaction issues
- Refund enquiries
- Technical support questions
- Escalation of issues requiring human assistance

The application combines a conversational interface with a support FAQ search tool to help provide relevant guidance.

## Key Features

- AI-powered conversational support.
- TensorPass AI Connect integration.
- Visitor-controlled AI account connection.
- FAQ search through a custom support tool.
- Guidance for common customer support scenarios.
- Human escalation when information is unavailable.
- Responsive chat interface.
- Clear handling of unsupported requests without inventing policies.

## Technology Stack

- React
- Vite
- JavaScript
- TensorPass AI Connect
- CSS
- Git and GitHub
- Vercel

## How It Works

1. A visitor opens SupportDesk AI.
2. The visitor connects an AI account through TensorPass AI Connect.
3. The visitor submits a support question.
4. The assistant uses the available support FAQ search tool to retrieve relevant guidance.
5. The assistant responds using the available information.
6. Questions that require account-specific investigation or information outside the FAQ are directed to human support.

## TensorPass AI Connect Integration

The project uses the TensorPass AI Connect JavaScript and React packages.

The integration is configured through an AiConnect client and AiConnectProvider.

The site key is supplied through an environment variable:

`VITE_TENSORPASS_SITE_KEY`

The application does not require visitors to enter a separate AI provider API key into the website. Visitors connect through the TensorPass-supported account connection flow.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/michael-sunday/supportdesk-ai.git
```

Navigate into the project:

```bash
cd supportdesk-ai
```

Install dependencies:

```bash
npm install
```

### Environment Configuration

Create a `.env.local` file in the project root.

Add:

```env
VITE_TENSORPASS_SITE_KEY=your_tensorpass_site_key
```

Replace the placeholder with your own site key.

Do not commit environment files containing credentials or secrets.

### Run Locally

```bash
npm run dev
```

Open the local address provided by Vite in your browser.

### Production Deployment

The application is deployed using Vercel.

Live application:

https://supportdesk-ai-one.vercel.app

GitHub repository:

https://github.com/michael-sunday/supportdesk-ai

## Example Support Scenarios

The application was tested with the following scenarios:

### Failed Payment

A user reports that a payment failed even though funds were deducted.

The assistant advises the user to retain the transaction reference and payment receipt, check transaction history, avoid repeated payments and contact human support for investigation.

### Password Recovery

A user cannot access an account after forgetting their password.

The assistant provides password recovery guidance and directs the user to the password reset process.

### Refund Enquiry

A user asks whether a refund is guaranteed within 24 hours.

The assistant avoids making an unsupported promise and directs the user to human support for case-specific information.

## Responsible Support Principles

SupportDesk AI is designed around the following principles:

- Do not invent account information or transaction records.
- Do not make unsupported refund or payment guarantees.
- Use available FAQ information when answering support questions.
- Recognise when an issue requires human intervention.
- Communicate clearly and professionally.
- Protect customer information.

## Project Purpose

This project was developed as a practical demonstration of technical customer support, AI integration, FAQ-based assistance, troubleshooting and customer experience design.

It explores how TensorPass AI Connect can be used to bring AI-powered support experiences into a website.

---

Built by **Michael Faith Sunday**.

## Screenshots

### SupportDesk AI — Connected Interface
![SupportDesk AI connected interface](screenshots/home-connected.webp)

### Password Reset Support
![Password reset guidance](screenshots/password-reset.webp)

### Payment Support
![Payment support guidance](screenshots/payment-support.webp)
