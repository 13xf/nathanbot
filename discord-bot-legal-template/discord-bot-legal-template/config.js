/*
  CUSTOMIZE THIS FILE:
  - Change siteName and ownerName.
  - Add one object per Discord bot in the bots array.
  - Replace every [bracketed instruction] with accurate information.
  - Keep each bot id unique; use lowercase letters, numbers, and hyphens.
*/
window.SITE_CONFIG = {
  siteName: "Bot Policies",
  ownerName: "Your name or organization",
  contactEmail: "you@example.com",
  bots: [
    {
      id: "example-bot",
      name: "Example Bot",
      tagline: "A short description of what this bot does.",
      inviteUrl: "", // Optional: paste the bot invite URL
      termsUpdated: "2026-01-01",
      privacyUpdated: "2026-01-01",
      terms: [
        { heading: "1. Acceptance of these terms", body: "By inviting, configuring, or using [BOT NAME] (the “Bot”), you agree to these Terms of Service. If you do not agree, do not use the Bot." },
        { heading: "2. Use of the bot", body: "You may use the Bot only in compliance with applicable laws, Discord's Terms of Service, and Discord's Community Guidelines. Do not use the Bot to harass others, distribute unlawful content, disrupt services, or attempt to exploit or interfere with the Bot." },
        { heading: "3. Availability and changes", body: "The Bot is provided on an [AS-IS / OTHER] basis. Features may change, be suspended, or be discontinued. Describe any uptime commitments or support expectations here; do not promise service levels you cannot maintain." },
        { heading: "4. Moderation and access", body: "The Bot owner may restrict or terminate access for misuse or violations of these terms. Explain how server administrators can configure or remove the Bot, and how users can request help." },
        { heading: "5. Disclaimers and liability", body: "[Describe the disclaimers and limits of liability that apply in your jurisdiction. Consider obtaining legal advice before publishing this section.]" },
        { heading: "6. Changes to these terms", body: "These terms may be updated from time to time. The “Last updated” date above indicates when this page was most recently revised. Explain how users will be notified of material changes." },
        { heading: "7. Contact", body: "Questions about these terms can be sent to [CONTACT EMAIL OR SUPPORT SERVER]." }
      ],
      privacy: [
        { heading: "1. Introduction", body: "This Privacy Policy explains how [OWNER / ORGANIZATION] handles information when you use [BOT NAME]. Update this policy to match the Bot's actual behavior and infrastructure." },
        { heading: "2. Information the bot processes", body: "List every category the Bot may receive or store, such as Discord user IDs, server IDs, channel IDs, message content, command inputs, settings, moderation events, or support messages. For each category, explain whether it is processed temporarily or stored, and why. Remove categories that do not apply." },
        { heading: "3. How information is used", body: "Explain the specific purposes for each category of information, such as providing commands, saving server settings, preventing abuse, troubleshooting, or responding to support requests. Do not list purposes that are not actually used." },
        { heading: "4. Storage, sharing, and service providers", body: "Identify where information is hosted, which databases or service providers are used, and whether information is shared with anyone. Describe any international transfers where relevant. If information is not shared, verify that this is true before saying so." },
        { heading: "5. Retention and deletion", body: "State how long each category is retained, what causes it to be deleted, and how a server owner or user can request deletion. Include a realistic contact method and expected response process." },
        { heading: "6. Security", body: "Describe the reasonable safeguards used to protect information. Do not guarantee that data is completely secure." },
        { heading: "7. Children's privacy", body: "[Explain whether the Bot is directed to children and how you handle age-related requirements that apply to your service and jurisdiction.]" },
        { heading: "8. Changes to this policy", body: "Explain how you will announce material privacy-policy changes and update the date shown above." },
        { heading: "9. Contact", body: "For privacy questions or data requests, contact [CONTACT EMAIL OR SUPPORT SERVER]." }
      ]
    }
  ]
};