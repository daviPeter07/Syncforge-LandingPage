export interface AboutLink {
  label: string;
  href: string;
}

export interface AboutChatMessage {
  from: "client" | "syncforge";
  text: string;
}
