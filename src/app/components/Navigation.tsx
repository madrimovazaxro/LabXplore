import { useState } from "react";
import { Atom, Globe, Search } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { useLanguage } from "../contexts/LanguageContext";
import { useAuth } from "../contexts/AuthContext";
import { SignInDialog } from "./SignInDialog";
import { ProfileSheet } from "./ProfileSheet";
import { UploadDialog } from "./UploadDialog";
import { SearchDialog } from "./SearchDialog";
import { Avatar, AvatarFallback } from "./ui/avatar";

interface NavigationProps {
  onPricingClick?: () => void;
  onExploreClick?: () => void;
  onAboutClick?: () => void;
  onHomeClick?: () => void;
}

export function Navigation({ onPricingClick, onExploreClick, onAboutClick, onHomeClick }: NavigationProps = {}) {
  const { language, setLanguage, t } = useLanguage();
  const { user } = useAuth();
  const [signInOpen, setSignInOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const initials = user
    ? user.fullName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "";

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Logo */}
            <button 
              onClick={onHomeClick}
              className="flex items-center gap-3 flex-shrink-0 hover:opacity-80 transition-opacity"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl blur opacity-50 animate-pulse" />
                <div className="relative w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Atom className="w-7 h-7 text-white" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent tracking-tight leading-none">
                  LabXplore
                </span>
                <span className="text-xs text-muted-foreground hidden sm:block">Science Without Borders</span>
              </div>
            </button>

            {/* Search Bar */}
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden md:flex flex-1 max-w-md"
            >
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <div className="w-full pl-10 pr-4 py-2 bg-muted/50 rounded-md text-left text-muted-foreground border border-input hover:bg-muted/70 transition-colors cursor-text">
                  {t("searchPlaceholder")}
                </div>
              </div>
            </button>

            {/* Navigation Links */}
            <div className="hidden lg:flex items-center gap-6">
              <button
                onClick={onExploreClick}
                className="text-foreground/70 hover:text-foreground transition-colors"
              >
                {t("exploreLabs")}
              </button>
              <button
                onClick={() => {
                  if (user) {
                    setUploadOpen(true);
                  } else {
                    setSignInOpen(true);
                  }
                }}
                className="text-foreground/70 hover:text-foreground transition-colors"
              >
                {t("uploadExperiment")}
              </button>
              <button
                onClick={onPricingClick}
                className="text-foreground/70 hover:text-foreground transition-colors"
              >
                {t("pricing") || "Pricing"}
              </button>
              <button
                onClick={onAboutClick}
                className="text-foreground/70 hover:text-foreground transition-colors"
              >
                {t("about")}
              </button>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              {/* Language Toggle */}
              <Select value={language} onValueChange={(value: any) => setLanguage(value)}>
                <SelectTrigger className="w-[110px] border-border">
                  <Globe className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="uzb">🇺🇿 Uzb</SelectItem>
                  <SelectItem value="eng">🇬🇧 Eng</SelectItem>
                  <SelectItem value="rus">🇷🇺 Rus</SelectItem>
                </SelectContent>
              </Select>

              {/* Auth/Profile Button */}
              {user ? (
                <Button
                  variant="ghost"
                  onClick={() => setProfileOpen(true)}
                  className="gap-2"
                >
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-green-500 text-white">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden sm:inline">{t("profile")}</span>
                </Button>
              ) : (
                <Button
                  onClick={() => setSignInOpen(true)}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-full"
                >
                  {t("signIn")}
                </Button>
              )}
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden pb-3">
            <button onClick={() => setSearchOpen(true)} className="w-full">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <div className="w-full pl-10 pr-4 py-2 bg-muted/50 rounded-md text-left text-muted-foreground border border-input">
                  {t("searchPlaceholder")}
                </div>
              </div>
            </button>
          </div>
        </div>
      </nav>

      <SignInDialog open={signInOpen} onOpenChange={setSignInOpen} />
      <ProfileSheet open={profileOpen} onOpenChange={setProfileOpen} />
      <UploadDialog open={uploadOpen} onOpenChange={setUploadOpen} />
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
