const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 bg-background border-t border-border/30">
      <div className="container-cinematic">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="font-display text-xl text-foreground">
            <span className="text-primary">N</span>ikola <span className="text-primary">K</span>rulj
          </div>

          {/* Copyright */}
          <p className="text-muted-foreground text-sm font-body">
            © {currentYear} Nikola Krulj. All rights reserved.
          </p>

          {/* Credits */}
          <p className="text-muted-foreground text-xs font-body">
            Film Editor • Filmmaker • Designer
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
