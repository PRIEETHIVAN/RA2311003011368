import type { ReactNode } from "react";
import Providers from "./providers";

export const metadata = {
  title: "Campus Notifications",
  description: "Notifications and Priority Inbox"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

