# UNCREBRO Security Radar x Birdeye 🛡️

A real-time security scanning dashboard for new token listings on Solana, built for the **Birdeye BIP Competition**.

## 🚀 Overview
Built by **Adhitya Wardantika (SMK YPUI Jakarta - Computer & Network Engineering)**. 
This tool monitors the Birdeye `new_listing` API and performs automated security audits to detect potential Rug-Pulls.

## 🛠️ Tech Stack
- **Framework:** React + Vite
- **API:** Birdeye DeFi API (v2)
- **Styling:** Custom Cyberpunk CSS Grid
- **Security Logic:** Automated contract analysis simulation

## 🛡️ Security Features
- **Real-time Monitoring:** Pulls fresh data directly from Solana mainnet.
- **Audit Sequence:** Checks for owner concentration and minting authorities.
- **Graceful Error Handling:** Implements UI mocking for restricted API tiers (401/429 handling).

---
*Developed as part of the UNCREBRO Cyber Division project.*