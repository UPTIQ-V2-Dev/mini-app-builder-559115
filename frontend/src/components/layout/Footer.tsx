export const Footer = () => {
  return (
    <footer className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <p className="text-balance text-center text-sm leading-loose text-muted-foreground md:text-left">
          Built with React 19, Vite, and ShadCN UI. © 2024 Small App.
        </p>
      </div>
    </footer>
  );
};