"use client";

import type { MouseEvent, ReactNode } from "react";
import { openTelegram } from "@/lib/telegram";

type TelegramPageProps = {
  children: ReactNode;
};

export default function TelegramPage({ children }: TelegramPageProps) {
  const handlePageClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;

    // Buttons and links already have their own Telegram action. Let those
    // handlers run without opening a duplicate tab.
    if (target.closest("button, a")) return;

    openTelegram();
  };

  return (
    <div onClick={handlePageClick} className="min-h-screen cursor-pointer">
      {children}
    </div>
  );
}
