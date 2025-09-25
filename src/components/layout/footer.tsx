export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container flex items-center justify-center py-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Scholar Suite. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
