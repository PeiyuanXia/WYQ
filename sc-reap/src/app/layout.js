import "./globals.css";

export const metadata = {
  title: "SC-REAP 供应链风险评估仪表盘",
  description: "Supply Chain Risk Evaluation & Assessment Dashboard"
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
