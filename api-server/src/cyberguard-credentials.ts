import { EmbedBuilder } from "discord.js";

import { brandFooter } from "./lib/brand";

const CREDENTIAL_COLOR = 0x2f81f7;

export interface CredentialEmbedOptions {
  title: string;
  username: string;
  password: string;
  /** Snowflake for the footer's ID, the same shape as every other bot embed. */
  id?: string | null;
  siteUrl?: string;
  nextStep?: string;
}

/**
 * The embed /reset password replies with. The password itself is a Discord
 * spoiler: it never appears outside ||…||.
 */
export function credentialEmbed({
  title,
  username,
  password,
  id,
  siteUrl = "",
  nextStep,
}: CredentialEmbedOptions): EmbedBuilder {
  return new EmbedBuilder()
    .setColor(CREDENTIAL_COLOR)
    .setTitle(title)
    .setDescription(
      [
        `**Roblox username**\n\`${username}\``,
        `**Default password**\n||${password}||`,
        "Tap the blacked-out password to reveal it.",
      ].join("\n\n"),
    )
    .addFields({
      name: "Next step",
      value:
        nextStep ??
        (siteUrl
          ? `Sign in at ${siteUrl}. The site asks you to choose your own password before the dashboard opens.`
          : "Sign in to CyberGuard Helper. The site asks you to choose your own password before the dashboard opens."),
    })
    .setFooter({ text: brandFooter(id) })
    .setTimestamp();
}
