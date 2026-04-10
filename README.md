# Stellar Soroban Issue Tracker

A full-stack Stellar testnet dApp for creating, assigning, responding to, and resolving support tickets on-chain.

This project includes:
- A Rust Soroban smart contract for ticket lifecycle management.
- A React + Vite frontend with a landing page and tracker dashboard.
- Freighter wallet integration for authenticated write operations.

## Live Contract

- Stellar Expert (Testnet): [https://stellar.expert/explorer/testnet/contract/CAE6YOLXQQUQXQOXRAUAKFKWIDXCO3H2MOPEFU5JHMHGRKU76OI43NX3](https://stellar.expert/explorer/testnet/contract/CAE6YOLXQQUQXQOXRAUAKFKWIDXCO3H2MOPEFU5JHMHGRKU76OI43NX3)

## Screenshots

### 1. Landing Page

![Landing Page](public/LANDING_PAGE.jpeg)

### 2. Contract on Stellar Expert

![Contract Explorer](public/CONTRACT.jpeg)

### 3. Main Tracker Dashboard

![Main Page](public/MAIN_PAGE.jpeg)

## Features

- Create tickets with subject, description, category, and priority.
- Assign tickets to an assignee using an authenticated admin address.
- Add responses and move ticket state to in-progress.
- Close and reopen tickets with access control checks.
- Browse ticket data with read methods:
	- get single ticket
	- list ticket IDs
	- get open ticket count
- Modern landing page with redirect to the tracker dashboard.

## Tech Stack

- Frontend: React 19, Vite 8
- Blockchain: Stellar Soroban (Testnet)
- Wallet: Freighter API
- SDK: @stellar/stellar-sdk
- Contract: Rust + soroban-sdk

## Project Structure

```text
.
├── contract/
│   ├── Cargo.toml
│   └── contracts/
│       └── hello-world/
│           ├── Cargo.toml
│           ├── Makefile
│           └── src/
│               ├── lib.rs
│               └── test.rs
├── lib/
│   └── stellar.js
├── public/
│   ├── LANDING_PAGE.jpeg
│   ├── CONTRACT.jpeg
│   └── MAIN_PAGE.jpeg
├── src/
│   ├── App.jsx
│   ├── MainPage.jsx
│   ├── App.css
│   └── Landing.css
└── package.json
```

## Smart Contract Methods

Implemented in contract/contracts/hello-world/src/lib.rs:

- create_ticket(id, reporter, subject, description, category, priority)
- assign_ticket(id, admin, assignee)
- add_response(id, responder, message)
- close_ticket(id, closer)
- reopen_ticket(id, reporter)
- get_ticket(id)
- list_tickets()
- get_open_count()

## Frontend-Contract Integration

The contract client lives in lib/stellar.js.

Configured constants:
- CONTRACT_ID: CAE6YOLXQQUQXQOXRAUAKFKWIDXCO3H2MOPEFU5JHMHGRKU76OI43NX3
- RPC_URL: https://soroban-testnet.stellar.org
- NETWORK_PASSPHRASE: Testnet

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- Freighter wallet extension

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open the local URL printed by Vite (typically http://localhost:5173).

### Production build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## How to Use

1. Open the landing page.
2. Click Launch Main Dashboard.
3. Connect Freighter wallet.
4. Create a ticket.
5. Manage and browse ticket data from the dashboard tabs.

## Notes

- Write calls require wallet authentication.
- Read calls are simulated with a demo address.
- This setup targets Stellar Testnet for development.
