
import { RiskLevel, ScamResult } from '../types';

const SCAM_PATTERNS = {
  BANKING: {
    keywords: ["icici", "hdfc", "sbi", "axis", "paytm", "phonepe", "gpay", "upi", "account blocked", "verify otp", "kyc update"],
    score: 95
  },
  UPI_SCAM: {
    keywords: ["upi://pay?", "scan qr", "send money", "recharge now", "claim reward"],
    score: 92
  },
  APK: {
    keywords: ["chrome://download", "intent://", ".apk", "install now"],
    score: 88
  },
  SHORTLINK: {
    keywords: ["bit.ly", "tinyurl", "goo.gl", "t.ly", "ow.ly", "cutt.ly"],
    score: 85
  },
  PHISHING: {
    keywords: ["login", "verify account", "otp required", "update details"],
    score: 90
  }
};

const SUSPICIOUS_TLDS = [".tk", ".ml", ".ga", ".cf", ".xyz", ".top", ".buzz"];

export function analyzeUrlHeuristically(url: string, messageBody: string = ''): ScamResult {
  const lowercaseUrl = url.toLowerCase();
  const lowercaseBody = messageBody.toLowerCase();
  
  let maxScore = 0;
  let category = "UNCATEGORIZED";
  const details: string[] = [];

  // Check category patterns
  for (const [key, pattern] of Object.entries(SCAM_PATTERNS)) {
    const found = pattern.keywords.some(kw => 
      lowercaseUrl.includes(kw) || lowercaseBody.includes(kw)
    );
    if (found) {
      if (pattern.score > maxScore) {
        maxScore = pattern.score;
        category = key;
      }
      details.push(`Matches ${key.replace('_', ' ')} risk profile`);
    }
  }

  // Suspicious TLD check
  if (SUSPICIOUS_TLDS.some(tld => lowercaseUrl.endsWith(tld) || lowercaseUrl.includes(tld + '/'))) {
    maxScore = Math.max(maxScore, 75);
    details.push("Suspicious Top-Level Domain (TLD) detected");
  }

  // Generic risk if none found but URL exists
  if (maxScore === 0) {
    maxScore = 15;
    category = "LOW RISK";
    details.push("No immediate red flags found by local engine");
  }

  let level = RiskLevel.SAFE;
  if (maxScore > 80) level = RiskLevel.DANGER;
  else if (maxScore > 40) level = RiskLevel.WARNING;

  return {
    url,
    riskScore: maxScore,
    category,
    details,
    level,
    timestamp: Date.now()
  };
}

export function extractUrls(text: string): string[] {
  const urlRegex = /https?:\/\/[^\s]+|www\.[^\s]+|bit\.ly\/[^\s]+|t\.ly\/[^\s]+|goo\.gl\/[^\s]+/gi;
  return text.match(urlRegex) || [];
}
