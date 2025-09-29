export default function FullscreenProductionLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="it">
      <body className="bg-black text-white">
        {children}
      </body>
    </html>
  )
}