import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface CourseEnrollModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const CourseEnrollModal = ({ isOpen, onClose, onSuccess }: CourseEnrollModalProps) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // 🔹 Telegram bot ma’lumotlaringizni shu yerga kiriting
  const TELEGRAM_BOT_TOKEN = "8539251121:AAFGtEJnpTQNJbTeKYEukkAj1HYrg_m3tQA"; // masalan: 1234567890:AA...
  const CHAT_ID = "-1003246337440"; // masalan: 987654321

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const message = `
📚 *Yangi kursga yozilish!*
👤 Ism: ${name}
📞 Telefon: ${phone}
    `;

    try {
      const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
          parse_mode: "Markdown",
        }),
      });

      const data = await res.json();
      if (!data.ok) throw new Error("Telegramga yuborishda xatolik yuz berdi");

      // Forma tozalanadi
      setName("");
      setPhone("");
      onClose();
      onSuccess();
    } catch (error) {
      console.error("Xatolik:", error);
      alert("Xatolik yuz berdi, qaytadan urinib ko‘ring.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Kursga yozilish
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="enroll-name">Ismingiz</Label>
            <Input
              id="enroll-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="bg-secondary border-border"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="enroll-phone">Telefon raqamingiz</Label>
            <Input
              id="enroll-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="bg-secondary border-border"
            />
          </div>
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-primary hover:opacity-90 transition-opacity"
          >
            {isLoading ? "Yuborilmoqda..." : "Yuborish"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
