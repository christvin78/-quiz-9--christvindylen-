import "./globals.css";
import "antd/dist/reset.css";
import { ConfigProvider } from "antd";

export const metadata = {
  title: "Ant Design Next.js Website",
  description: "Quiz 9 - Christvin Dylen",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ConfigProvider
          theme={{
            token: {
              colorPrimary: "#1677ff",
              borderRadius: 12,
              fontSize: 16,
              colorBgContainer: "#ffffff",
            },
          }}
        >
          {children}
        </ConfigProvider>
      </body>
    </html>
  );
}
