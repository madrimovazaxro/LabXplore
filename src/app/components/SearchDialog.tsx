import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Input } from "./ui/input";
import { Search, X, Filter } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("all");

  const mockResults = [
    {
      id: 1,
      title: "Colorful Chemical Reactions",
      subject: "chemistry",
      thumbnail: "https://images.unsplash.com/photo-1616458964840-5108e4d3adb3?w=200",
      username: "Sarah_Chen",
      country: "🇸🇬",
    },
    {
      id: 2,
      title: "Physics: Newton's Laws",
      subject: "physics",
      thumbnail: "https://images.unsplash.com/photo-1720540010412-343f3f81b91f?w=200",
      username: "Ali_Rahman",
      country: "🇺🇿",
    },
  ];

  const filteredResults = mockResults.filter((r) => {
    const matchesQuery = query ? r.title.toLowerCase().includes(query.toLowerCase()) : true;
    const matchesSubject = subjectFilter === "all" || r.subject === subjectFilter;
    return matchesQuery && matchesSubject;
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{t("searchPlaceholder")}</DialogTitle>
          <DialogDescription>
            Find experiments by title, subject, or keyword
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder={t("searchPlaceholder")}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10 pr-10"
              autoFocus
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <X className="w-5 h-5 text-muted-foreground hover:text-foreground" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Filter className="w-5 h-5 text-muted-foreground" />
            <Select value={subjectFilter} onValueChange={setSubjectFilter}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder={t("searchBySubject")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("allSubjects")}</SelectItem>
                <SelectItem value="chemistry">{t("chemistry")}</SelectItem>
                <SelectItem value="physics">{t("physics")}</SelectItem>
                <SelectItem value="biology">{t("biology")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-4 max-h-96 overflow-y-auto space-y-3">
          {filteredResults.length > 0 ? (
            filteredResults.map((result) => (
              <div
                key={result.id}
                className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
              >
                <ImageWithFallback
                  src={result.thumbnail}
                  alt={result.title}
                  className="w-20 h-20 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h4 className="text-foreground mb-1">{result.title}</h4>
                  <div className="flex items-center gap-2">
                    <Badge className="text-xs">{t(result.subject)}</Badge>
                    <span className="text-sm text-muted-foreground">
                      {result.country} {result.username}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              {query || subjectFilter !== "all" 
                ? `No results found${query ? ` for "${query}"` : ""}${subjectFilter !== "all" ? ` in ${t(subjectFilter)}` : ""}`
                : "Start typing or select a subject to search experiments..."}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
