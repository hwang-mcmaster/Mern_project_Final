import Providers from "@/components/Providers";

export const metadata = {
  title: "Haobo Portfolio",
  description: "Systems-minded developer portfolio",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
